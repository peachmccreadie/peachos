/**
 * Deterministic pseudo-random helper for purely decorative, render-time
 * randomness (star positions, confetti drift). Using Math.random() directly
 * during render is impure and disallowed by the React Compiler lint rules —
 * this keeps the same "random-looking" output as a pure function of a seed.
 */
export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}
