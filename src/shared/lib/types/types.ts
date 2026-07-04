export type ExtractResult<T> = T extends { result: infer R } ? R : never;
