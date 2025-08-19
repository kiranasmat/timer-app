import { formatTime, DEFAULT_SECONDS, tick, type TimerState } from "./timer";

describe("formatTime", () => {
  it("pads minutes and seconds", () => {
    expect(formatTime(0)).toBe("00:00");
    expect(formatTime(5)).toBe("00:05");
    expect(formatTime(65)).toBe("01:05");
  });
});

describe("tick", () => {
  const base: TimerState = { secondsLeft: 3, isRunning: true };

  it("decrements when running", () => {
    const next = tick(base);
    expect(next.secondsLeft).toBe(2);
    expect(next.isRunning).toBe(true);
  });

  it("stops at zero", () => {
    const atOne: TimerState = { secondsLeft: 1, isRunning: true };
    const next = tick(atOne);
    expect(next.secondsLeft).toBe(0);
    expect(next.isRunning).toBe(false);
  });

  it("does nothing if paused", () => {
    const paused: TimerState = { secondsLeft: 10, isRunning: false };
    expect(tick(paused)).toEqual(paused);
  });
});
