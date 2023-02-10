export interface ICache<T> {
  get(id: string): Promise<T | null>;
  set(id: string, data: T): Promise<void>;
}
