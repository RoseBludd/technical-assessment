export function normalizeValues(values: number[]) {
  const max = Math.max(...values);
  return values.map((v) => v / max);
}
