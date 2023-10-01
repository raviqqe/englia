export class PromiseQueue {
  private readonly queue: Promise<unknown>[] = [];

  public push(promise: Promise<unknown>): void {
    this.queue.push(promise);
  }

  public async wait(): Promise<void> {
    await Promise.all(this.queue);
  }
}
