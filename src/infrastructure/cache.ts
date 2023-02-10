export interface ICache<T> {
  get(id: string): Promise<T>;
  set(id: string, data: T): Promise<void>;
}
