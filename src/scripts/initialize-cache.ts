import { CommandRunner } from "@/infrastructure/command-runner";
import { CacheInitializer } from "@/infrastructure/cahce-initializer";

new CommandRunner().run(async () => {
  await new CacheInitializer().initialize();
});
