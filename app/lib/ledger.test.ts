import { describe, expect, it } from "vitest";
import { countUp, formatBalance, screenState } from "./ledger";

describe("formatBalance", () => {
  it("formats GBP with two decimals", () => {
    expect(formatBalance(2418.6)).toBe("£2,418.60");
    expect(formatBalance(0)).toBe("£0.00");
  });
});

describe("countUp", () => {
  it("stays at 0 during the initial delay", () => {
    expect(countUp(0, 100).value).toBe(0);
  });
  it("reaches the target when finished", () => {
    const r = countUp(5000, 100);
    expect(r.done).toBe(true);
    expect(r.value).toBeCloseTo(100);
  });
});

describe("screenState", () => {
  it("shows the active screen and offsets the rest", () => {
    expect(screenState(1, 1)).toEqual({ op: 1, y: "0px" });
    expect(screenState(1, 0)).toEqual({ op: 0, y: "-26px" });
    expect(screenState(1, 2)).toEqual({ op: 0, y: "26px" });
  });
});
