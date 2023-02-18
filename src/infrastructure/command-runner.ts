export class CommandRunner {
  public async run(run: () => Promise<void>): Promise<void> {
    run().catch((error) => {
      // eslint-disable-next-line no-console
      console.error(error);
      process.exit(1);
    });
  }
}
