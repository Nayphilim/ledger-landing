export const HERO_TARGET = 2418.6;

export function formatBalance(v: number): string {
  return "£" + v.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function countUp(
  elapsedMs: number,
  target: number,
  dur = 1600,
  delay = 700,
): { value: number; done: boolean } {
  const t = Math.min(1, Math.max(0, (elapsedMs - delay) / dur));
  const ease = 1 - Math.pow(1 - t, 3);
  return { value: target * ease, done: t >= 1 };
}

export function screenState(feature: number, i: number): { op: number; y: string } {
  return { op: feature === i ? 1 : 0, y: feature === i ? "0px" : feature > i ? "-26px" : "26px" };
}
