"use client";
import { useEffect, useMemo, useReducer } from "react";
import {
  DEFAULT_SECONDS,
  formatTime,
  tick,
  type TimerState,
} from "@/lib/timer";

type Action =
  | { type: "start" }
  | { type: "pause" }
  | { type: "reset" }
  | { type: "tick" }
  | { type: "set"; seconds: number };

function reducer(
  state: TimerState & { defaultSeconds: number },
  action: Action
) {
  switch (action.type) {
    case "start":
      return { ...state, isRunning: true };
    case "pause":
      return { ...state, isRunning: false };
    case "reset":
      return {
        secondsLeft: state.defaultSeconds,
        isRunning: false,
        defaultSeconds: state.defaultSeconds,
      };
    case "set":
      return {
        secondsLeft: action.seconds,
        isRunning: false,
        defaultSeconds: action.seconds,
      };
    case "tick": {
      const next = tick(state);
      return { ...state, ...next };
    }
    default:
      return state;
  }
}

export default function Timer({ initialSeconds }: { initialSeconds?: number }) {
  const init = useMemo(() => {
    const start = initialSeconds ?? DEFAULT_SECONDS;
    return { secondsLeft: start, isRunning: false, defaultSeconds: start };
  }, [initialSeconds]);

  const [state, dispatch] = useReducer(reducer, init);

  // ticking side-effect
  useEffect(() => {
    if (!state.isRunning) return;
    const id = setInterval(() => dispatch({ type: "tick" }), 1000);
    return () => clearInterval(id);
  }, [state.isRunning]);

  // keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === " ") {
        e.preventDefault();
        if (state.isRunning) {
          dispatch({ type: "pause" });
        } else {
          dispatch({ type: "start" });
        }
      } else if (e.key.toLowerCase() === "r") {
        dispatch({ type: "reset" });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.isRunning]);

  const label = state.isRunning ? "Pause" : "Start";

  return (
    <div className="container d-flex flex-column mt-5 mb-5 align-items-center justify-content-center min-vh-100 text-center bg-danger">
      <h1 className="fw-semibold mb-4" aria-label="Timer">
        Timer
      </h1>

      <div className="display-1 font-monospace mb-4" aria-live="polite">
        {formatTime(state.secondsLeft)}
      </div>

      <div className="d-flex gap-2 mb-4">
        <button
          className="btn btn-primary px-4 py-2"
          onClick={() =>
            dispatch({ type: state.isRunning ? "pause" : "start" })
          }
          aria-pressed={state.isRunning}
        >
          {label}
        </button>
        <button
          className="btn btn-secondary px-4 py-2"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset
        </button>
      </div>

      <form
        className="d-flex align-items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const mins = Number(fd.get("minutes"));
          const secs = Math.max(0, Math.floor(mins * 60));
          dispatch({ type: "set", seconds: secs });
        }}
      >
        <label htmlFor="minutes" className="form-label me-2 mb-0">
          Minutes:
        </label>
        <input
          id="minutes"
          name="minutes"
          type="number"
          min={0}
          step={1}
          defaultValue={Math.floor((initialSeconds ?? DEFAULT_SECONDS) / 60)}
          className="form-control w-auto"
        />
        <button className="btn btn-success px-3" type="submit">
          Set
        </button>
      </form>
    </div>
  );
}
