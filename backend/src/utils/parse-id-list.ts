/**
 * Query value -> list of numbers. Accepts `"1,2,3"`, repeated params (`ids=1&ids=2`) and a mix.
 * Invalid parts become `NaN`, so `@IsInt({ each: true })` rejects them. Empty parts are skipped.
 */
export const parseIdList = (value: unknown): number[] => {
  const parts = (Array.isArray(value) ? value : [value]).flatMap((v) => String(v).split(','));
  return parts
    .map((part) => part.trim())
    .filter(Boolean)
    .map(Number);
};
