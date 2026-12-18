export function validateProfileShape(value: unknown): value is object {
  return Boolean(value && typeof value === 'object');
}
