import { CacheInitializer } from "@/infrastructure/cache-initializer";
import { CommandRunner } from "@/infrastructure/command-runner";

new CommandRunner().run(async () => {
  await new CacheInitializer().initialize();
});
