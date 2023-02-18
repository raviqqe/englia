import { CommandRunner } from "@/infrastructure/command-runner";
import { CacheInitializer } from "@/infrastructure/cache-initializer";

new CommandRunner().run(async () => {
  await new CacheInitializer().initialize();
});
