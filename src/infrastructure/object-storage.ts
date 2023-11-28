export interface ObjectStorage<T> {
  get(id: string): Promise<T | null>;
  set(value: T): Promise<string>;
}
