/** Browser text-to-speech. Personal corrections only use on-device voices. */

export function canSpeak(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window
  );
}

function pickVoice(localOnly = false): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => !localOnly || v.localService);
  return (
    voices.find((v) => v.lang === 'en-GB' && /natural|google|daniel|serena/i.test(v.name)) ??
    voices.find((v) => v.lang === 'en-GB') ??
    voices.find((v) => v.lang === 'en-US' && /natural|google|samantha/i.test(v.name)) ??
    voices.find((v) => v.lang.startsWith('en'))
  );
}

export function hasLocalEnglishVoice() {
  return canSpeak() && !!pickVoice(true);
}

export function onVoicesChanged(notify: () => void) {
  if (!canSpeak()) return () => {};
  const synth = window.speechSynthesis;
  synth.addEventListener('voiceschanged', notify);
  return () => synth.removeEventListener('voiceschanged', notify);
}

export function speak(text: string, rate = 0.92, localOnly = false): void {
  if (!canSpeak() || !text) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(localOnly);
  if (localOnly && !voice) return;
  if (voice) u.voice = voice;
  u.lang = voice?.lang ?? 'en-GB';
  u.rate = rate;
  synth.speak(u);
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}
