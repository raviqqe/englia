import { it, expect } from "vitest";

it("tests", () => {
  expect(true).toBe(true);
});

// TODO Enable this test when @next/font is fixed.
// it("renders word definition", async () => {
//   expect(
//     render(
//       <WordDefinition
//         actionable
//         definition={
//           parseDefinition(
//             await readFile("../../../../../test/go.html", "utf-8.js")
//           )!
//         }
//       />
//     ).container.firstChild
//   ).toMatchSnapshot();
// });
