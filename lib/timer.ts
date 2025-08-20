// lib/timer.ts

export type TimerState = {
  secondsLeft: number;
  isRunning: boolean;
};

export const DEFAULT_SECONDS = 1500; // 25 minutes

// Format seconds -> mm:ss
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Advance the timer by one second
export function tick(state: TimerState): TimerState {
  if (!state.isRunning) return state;

  if (state.secondsLeft > 1) {
    return { ...state, secondsLeft: state.secondsLeft - 1 };
  }

  // when reaching 0, stop the timer
  return { secondsLeft: 0, isRunning: false };
}
