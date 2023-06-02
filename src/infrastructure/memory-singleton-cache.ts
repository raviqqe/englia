import { type CachedRepository } from "./cached-repository.js";
import { SingletonCache } from "./singleton-cache.js";

export class MemorySingletonCache<T>
  extends SingletonCache<T>
  implements CachedRepository
{
  private value: T | null = null;

  // eslint-disable-next-line @typescript-eslint/require-await
  public async get(): Promise<T | null> {
    return this.value;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async set(value: T): Promise<void> {
    this.value = value;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async clear(): Promise<void> {
    this.value = null;
  }
}
