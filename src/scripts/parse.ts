import { readFile } from "node:fs/promises";
import { z } from "zod";
import { CommandRunner } from "@/infrastructure/command-runner.js";
import { parse } from "@/infrastructure/wiktionary/parse.js";

new CommandRunner().run(async () => {
  const [, , path] = z
    .tuple([z.string(), z.string(), z.string().min(1)])
    .parse(process.argv);

  const html = await readFile(path, "utf-8");

  // eslint-disable-next-line no-console
  console.log(JSON.stringify(parse(html), null, 2));
});
