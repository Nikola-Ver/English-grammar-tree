/**
 * Subscribe to the signed-in learner's single coaching document after the practice state
 * has loaded. Keep review text in memory only for the current session.
 */
import { deleteField, doc, getDoc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { type ClaudeMistake, parseClaudeDoc } from './claude';

// Previous versions kept a copy of the server log even after sign-out.
try {
  localStorage.removeItem('claude_log_v1');
  localStorage.removeItem('corrections_v2');
} catch {
  // Storage disabled.
}

// Do not expose a previous learner's writing before Firebase has identified the owner.
let list: ClaudeMistake[] = [];
let currentUid: string | null = null;
let unsubscribe: (() => void) | null = null;
let revision = 0;
const listeners = new Set<() => void>();

function set(next: ClaudeMistake[]) {
  list = next;
  for (const fn of listeners) fn();
}

function ref(uid: string) {
  return doc(db, 'users', uid, 'practice', 'claude');
}

export function getClaudeLog(): ClaudeMistake[] {
  return list;
}

export function subscribeClaudeLog(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function watchClaudeLog(uid: string) {
  if (currentUid === uid && unsubscribe) return;
  if (currentUid !== uid) {
    unsubscribe?.();
    currentUid = uid;
    set([]);
  }
  unsubscribe = onSnapshot(
    ref(uid),
    (snap) => {
      if (uid !== currentUid || snap.metadata.hasPendingWrites) return;
      if (snap.metadata.fromCache && !snap.exists()) return;
      revision++;
      set(snap.exists() ? parseClaudeDoc(snap.data()) : []);
    },
    () => {
      // An explicit refresh or the next state pull can reattach after a permanent error.
      if (uid === currentUid) unsubscribe = null;
    },
  );
}

export async function pullClaudeLog(uid: string): Promise<boolean> {
  if (uid !== currentUid) return false;
  watchClaudeLog(uid);
  const request = ++revision;
  try {
    const snap = await getDoc(ref(uid));
    if (currentUid !== uid) return false;
    if (request === revision) set(snap.exists() ? parseClaudeDoc(snap.data()) : []);
    return !snap.metadata.fromCache;
  } catch {
    return false;
  }
}

export function stopClaudeLog() {
  revision++;
  currentUid = null;
  unsubscribe?.();
  unsubscribe = null;
  if (list.length) set([]);
}

/** Remove one reported mistake (wrongly attributed, or simply unwanted). */
export async function deleteClaudeMistake(id: string): Promise<void> {
  const uid = currentUid;
  if (!uid) return;
  const request = ++revision;
  await updateDoc(ref(uid), { [`m.${id}`]: deleteField(), updatedAt: Date.now() });
  if (currentUid === uid && revision === request) set(list.filter((m) => m.id !== id));
}

/** Remove everything Claude has reported. */
export async function clearClaudeLog(): Promise<void> {
  const uid = currentUid;
  if (!uid) return;
  const request = ++revision;
  await setDoc(ref(uid), { v: 1, m: {}, updatedAt: Date.now() });
  if (currentUid === uid && revision === request) set([]);
}
