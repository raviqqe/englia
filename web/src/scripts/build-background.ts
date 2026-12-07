import { writeFile } from "node:fs/promises";
import { optimize } from "svgo";
import { generateBackground } from "./build-background/background.js";

await writeFile("public/background.svg", optimize(generateBackground(7)).data);
