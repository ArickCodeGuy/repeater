/**
 * Shuffles `array` in place (Fisher–Yates) and returns it.
 * Every permutation is equally likely.
 *
 * @param random Returns a number in `[0, 1)`. Override for deterministic tests.
 */
export const shuffle = <T>(
  array: T[],
  random: () => number = Math.random,
): T[] => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};
