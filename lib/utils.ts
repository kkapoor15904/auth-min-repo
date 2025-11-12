export type NonEmptyArray<T> = [T, ...T[]];

export function extractFormData<K extends string>(
  formData: FormData,
  keys: NonEmptyArray<K>
): Record<K, string> {
  return keys.reduce(
    (obj, currKey) => ({
      ...obj,
      [currKey]: formData.get(currKey) as string,
    }),
    {} as Record<K, string>
  );
}
