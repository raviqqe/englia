import { CommandRunner } from "@/infrastructure/command-runner";
import { parse } from "@/infrastructure/wiktionary/parse-v2";
import { readFile } from "fs/promises";
import { z } from "zod";

new CommandRunner().run(async () => {
  const [, , path] = z
    .tuple([z.string(), z.string(), z.string().min(1)])
    .parse(process.argv);

  const html = await readFile(path, "utf-8");

  console.log(JSON.stringify(parse(html), null, 2));
});
