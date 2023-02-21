import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { GotJsonHttpClient } from "@/infrastructure";
import { CommandRunner } from "@/infrastructure/command-runner";
import { z } from "zod";

const fixtureDirectory = "test";

const argumentListType = z.tuple([z.string().min(1)]);
const responseType = z.object({ parse: z.object({ text: z.string() }) });

new CommandRunner().run(async () => {
  const [word] = argumentListType.parse(process.argv.slice(2));

  const json = responseType.parse(
    await new GotJsonHttpClient().get("foo" + word)
  );

  await mkdir(fixtureDirectory, { recursive: true });
  await writeFile(join(fixtureDirectory, word + ".html"), json.parse.text);
});
