import { toIterable, toStream } from "@raviqqe/hidash/stream.js";

export type ByteStream = ReadableStream<Uint8Array>;

export abstract class StreamCache {
  public async getOrSet(
    key: string,
    getValue: () => Promise<ByteStream>,
  ): Promise<ByteStream> {
    const cached = await this.get(key);

    if (cached !== null) {
      return cached;
    }

    const values = (await getValue()).tee();
    const promise = this.set(key, values[1]);

    // On some edge runtime, pending promises get cancelled at the end of run.
    // So we forcibly wait for a `set` method to complete here.
    return toStream(
      (async function* () {
        yield* toIterable(values[0]);
        await promise;
      })(),
    );
  }

  public abstract get(key: string): Promise<ByteStream | null>;
  public abstract set(key: string, value: ByteStream): Promise<void>;
}
