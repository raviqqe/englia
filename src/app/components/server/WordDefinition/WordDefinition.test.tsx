// TODO Enable this test when @next/font is fixed.
// import { render } from "@testing-library/react";
// import { it, expect } from "vitest";
// import { WordDefinition } from "./WordDefinition";
// import { parseDefinition } from "@/infrastructure/wiktionary";
// import { readFile } from "fs/promises";

// it("renders word definition", async () => {
//   expect(
//     render(
//       <WordDefinition
//         actionable
//         definition={
//           parseDefinition(
//             await readFile("../../../../../test/go.html", "utf-8")
//           )!
//         }
//       />
//     ).container.firstChild
//   ).toMatchSnapshot();
// });
