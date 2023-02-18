export class CommandRunner {
  public run(run: () => Promise<void>): void {
    run().catch((error) => {
      // eslint-disable-next-line no-console
      console.error(error);
      process.exit(1);
    });
  }
}
