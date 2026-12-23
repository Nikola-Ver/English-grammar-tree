// Preserve the v1 keys. Apply was always a recognition question and Build a production task.
export const steps = ['apply', 'build', 'nuance'] as const;
export type Step = (typeof steps)[number];
export type Activity = Partial<Record<Step | 'saved', boolean>>;
export type Progress = Record<string, Activity>;

export function score(item?: Activity) {
  return steps.filter((step) => item?.[step] === true).length;
}

export function nextStep(item?: Activity) {
  return steps.find((step) => !item?.[step]) ?? 'apply';
}

export function clearMilestones(items: Progress): Progress {
  return Object.fromEntries(
    Object.keys(items)
      .filter((key) => items[key].saved)
      .map((key) => [key, { saved: true }]),
  );
}

export function readProgress(key: string): { last?: string; items: Progress } {
  const items: Progress = {};
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (data?.items && typeof data.items === 'object') {
      for (const [id, value] of Object.entries(data.items)) {
        if (!/^[abc][12]_\d+$/.test(id) || !value || typeof value !== 'object') continue;
        items[id] = Object.fromEntries(
          [...steps, 'saved']
            .filter((k) => (value as Record<string, unknown>)[k] === true)
            .map((k) => [k, true]),
        );
      }
      return { items, last: typeof data.last === 'string' ? data.last : undefined };
    }
  } catch {
    // The lesson remains usable without local storage.
  }
  return { items };
}
