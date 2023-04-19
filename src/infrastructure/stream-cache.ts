export type ByteStream = ReadableStream<Uint8Array>;

export abstract class StreamCache {
  public async getOrSet(
    key: string,
    getValue: () => Promise<ByteStream>
  ): Promise<ByteStream> {
    const cached = await this.get(key);

    if (cached !== null) {
      return cached;
    }

    const values = (await getValue()).tee();

    void this.set(key, values[1]);

    return values[0];
  }

  public abstract get(key: string): Promise<ByteStream | null>;
  public abstract set(key: string, value: ByteStream): Promise<void>;
}
