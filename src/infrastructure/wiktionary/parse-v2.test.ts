import { parseDocument } from "htmlparser2";
import { it, expect } from "vitest";
import { iterateNodes, partOfSpeech } from "./parse-v2";
import { Input, iterableInput } from "@raviqqe/parsdown";
import { ChildNode } from "domhandler";

const createInput = (html: string): Input<ChildNode> => {
  return iterableInput(iterateNodes(parseDocument(html).firstChild));
};

// TODO
// for (const page of [
//   "apple",
//   "email",
//   "fire",
//   "go",
//   "hiking",
//   "read",
//   "possess",
//   "rectangular",
//   "savannah",
//   "sound",
// ]) {
//   it(`parses a page of ${page}`, async () => {
//     expect(
//       parse(
//         await readFile(
//           resolve(__dirname, `../../../test/${page}.html`),
//           "utf-8"
//         )
//       )
//     ).toMatchSnapshot();
//   });
// }

it("parses a part of speech section", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
  `;

  expect(partOfSpeech()(createInput(input))).toEqual({
    attributes: [],
    definitions: [],
    partOfSpeech: "noun",
  });
});
