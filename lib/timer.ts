export type TimerState = {
  secondsLeft: number;
  isRunning: boolean;
};

export const DEFAULT_SECONDS = 25 * 60; // 25 minutes

export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return `${mm}:${ss}`;
}

// Keep logic plain with a single early exit where possible
export function tick(state: TimerState): TimerState {
  if (!state.isRunning) {
    return state;
  }
  const next = state.secondsLeft - 1;
  if (next <= 0) {
    return { secondsLeft: 0, isRunning: false };
  }
  return { secondsLeft: next, isRunning: true };
}
