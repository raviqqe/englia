import { toIterable, toStream } from "@raviqqe/loscore/async";
import { type ByteStream } from "./byte-stream.js";

export abstract class StreamCache {
  public async getOrSet(
    key: string,
    getValue: () => Promise<ByteStream>,
  ): Promise<ByteStream> {
    const cached = await this.get(key);

    if (cached !== undefined) {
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

  public abstract get(key: string): Promise<ByteStream | undefined>;
  public abstract set(key: string, value: ByteStream): Promise<void>;
}
