import { existsSync } from "node:fs";
import { writeFile, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { glob } from "glob";

// TODO Remove this hack when the `react-icons` package is fixed.

const directory = "node_modules/react-icons";

for (const subDirectory of await readdir(directory)) {
  const path = join(directory, subDirectory, "package.json");

  if (!existsSync(path)) {
    continue;
  }

  await writeFile(
    path,
    JSON.stringify(
      {
        ...JSON.parse(await readFile(path, "utf-8")),
        main: subDirectory === "lib" ? "./esm/index.js" : "./index.esm.js",
        type: "module",
        types: "./index.d.ts",
      },
      null,
      2,
    ),
  );
}

for (const path of await glob(directory + "/**/*.js")) {
  await writeFile(
    path,
    (await readFile(path, "utf-8")).replace(
      "'../lib'",
      "'../lib/esm/index.js'",
    ),
  );
}

for (const path of await glob(directory + "/lib/**/*.js")) {
  await writeFile(
    path,
    (await readFile(path, "utf-8"))
      .replace(/from ['"](\.\/.+)['"]/g, "from '$1.js'")
      .replaceAll(".js.js", ".js"),
  );
}
