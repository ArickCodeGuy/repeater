/** First value that occurs more than once, or `undefined` */
export const findDuplicate = <T>(values: T[]): T | undefined => {
  const seen = new Set<T>();
  for (const value of values) {
    if (seen.has(value)) return value;
    seen.add(value);
  }
  return undefined;
};
