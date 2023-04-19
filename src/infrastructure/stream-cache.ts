import { Cache } from "./cache";

export abstract class StreamCache<T extends string> extends Cache<T> {
  public abstract getStream(key: string): Promise<ReadableStream | null>;
}
