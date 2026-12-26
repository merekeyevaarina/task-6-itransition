let shared: AudioContext | null = null;

export function unlockAudio(): AudioContext {
  shared ??= new AudioContext();
  void shared.resume();
  return shared;
}
