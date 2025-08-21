import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Timer from "./timer";

jest.useFakeTimers();

describe("Timer Component", () => {
  it("renders default time and controls", () => {
    render(<Timer />);
    expect(screen.getByRole("heading", { name: /timer/i })).toBeInTheDocument();
    expect(screen.getByText("25:00")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /start/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /reset/i })).toBeInTheDocument();
  });

  it("starts, ticks, pauses, and resets", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<Timer initialSeconds={10} />);

    // start
    await user.click(screen.getByRole("button", { name: /start/i }));
    jest.advanceTimersByTime(3000);
   expect(await screen.findByText("00:07")).toBeInTheDocument();


    // pause
    await user.click(screen.getByRole("button", { name: /pause/i }));
    jest.advanceTimersByTime(3000);
   expect(await screen.findByText("00:07")).toBeInTheDocument();
 // still 7

    // reset
    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect(await screen.findByText("00:10")).toBeInTheDocument();
  });

  it("supports keyboard: Space toggles, R resets", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<Timer initialSeconds={5} />);

    await user.keyboard(" ");
    jest.advanceTimersByTime(2000);
    expect(await screen.findByText("00:03")).toBeInTheDocument();

    await user.keyboard(" ");
    jest.advanceTimersByTime(2000);
    expect(await screen.findByText("00:03")).toBeInTheDocument();

    await user.keyboard("r");
    expect(await screen.findByText("00:05")).toBeInTheDocument();
  });
});
