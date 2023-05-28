import { existsSync } from "node:fs";
import { writeFile, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

// TODO Remove this hack when the `react-icons` package is fixed.

const directory = "node_modules/react-icons";

for (const subDirectory of await readdir(directory)) {
  const path = join(directory, subDirectory, "package.json");

  if (!existsSync(path) || subDirectory === "lib") {
    continue;
  }

  await writeFile(
    path,
    JSON.stringify(
      {
        ...JSON.parse(await readFile(path, "utf-8")),
        type: "module",
        main: "./index.esm.js",
        types: "./index.d.ts",
      },
      null,
      2
    )
  );
}
