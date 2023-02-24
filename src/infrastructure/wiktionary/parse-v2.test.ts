import { parseDocument } from "htmlparser2";
import { it, expect, describe } from "vitest";
import {
  attributes,
  etymology,
  iterateNodes,
  parse,
  partOfSpeech,
} from "./parse-v2";
import { Input, iterableInput, many } from "@raviqqe/parsdown";
import { ChildNode } from "domhandler";
import { readFile } from "fs/promises";
import { resolve } from "path";

const createInput = (html: string): Input<ChildNode> => {
  return iterableInput(iterateNodes(parseDocument(html).firstChild));
};

for (const page of [
  "apple",
  "email",
  "fire",
  "go",
  "hiking",
  "read",
  "possess",
  "rectangular",
  "savannah",
  "sound",
]) {
  it(`parses a page of ${page}`, async () => {
    expect(
      parse(
        await readFile(
          resolve(__dirname, `../../../test/${page}.html`),
          "utf-8"
        )
      )
    ).toMatchSnapshot();
  });
}

it("parses an etymology", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Etymology">Etymology</span>
    </h3>
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
  `;

  expect(etymology()(createInput(input))).toEqual({
    word: "apple",
    pronunciation: null,
    partsOfSpeech: [
      {
        attributes: [],
        definitions: [],
        partOfSpeech: "noun",
      },
    ],
  });
});

it("parses etymologies", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Etymology">Etymology</span>
    </h3>
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
    <h3>
      <span class="mw-headline" id="Etymology_2">Etymology 2</span>
    </h3>
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
  `;

  expect(many(etymology())(createInput(input))).toEqual([
    {
      word: "apple",
      pronunciation: null,
      partsOfSpeech: [
        {
          attributes: [],
          definitions: [],
          partOfSpeech: "noun",
        },
      ],
    },
    {
      word: "apple",
      pronunciation: null,
      partsOfSpeech: [
        {
          attributes: [],
          definitions: [],
          partOfSpeech: "noun",
        },
      ],
    },
  ]);
});

it("parses an etymology with pronunciation", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Etymology">Etymology</span>
    </h3>
    <h3>
      <span class="mw-headline" id="Pronunciation">Pronunciation</span>
    </h3>
    <ul></ul>
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
  `;

  expect(etymology()(createInput(input))).toEqual({
    word: "apple",
    pronunciation: null,
    partsOfSpeech: [
      {
        attributes: [],
        definitions: [],
        partOfSpeech: "noun",
      },
    ],
  });
});

it("parses a part of speech", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
  `;

  expect(partOfSpeech()(createInput(input))).toEqual({
    attributes: [],
    definitions: [],
    partOfSpeech: "noun",
  });
});

it("parses parts of speech", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
    <h3>
      <span class="mw-headline" id="verb">Verb</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
  `;

  expect(many(partOfSpeech())(createInput(input))).toEqual([
    {
      attributes: [],
      definitions: [],
      partOfSpeech: "noun",
    },
    {
      attributes: [],
      definitions: [],
      partOfSpeech: "verb",
    },
  ]);
});

it("parses parts of speech with garbage sections", () => {
  const input = `
    <h3>
      <span class="mw-headline" id="Noun">Noun</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
    <h4>
      <span class="mw-headline" id="Foo">foo</span> 
    </h4>
    <h3>
      <span class="mw-headline" id="Verb">verb</span> 
    </h3>
    <p>
      <strong class="headword">apple</strong>
    </p>
    <ol></ol>
  `;

  expect(many(partOfSpeech())(createInput(input))).toEqual([
    {
      attributes: [],
      definitions: [],
      partOfSpeech: "noun",
    },
    {
      attributes: [],
      definitions: [],
      partOfSpeech: "verb",
    },
  ]);
});

describe(attributes.name, () => {
  it("parses an attribute", () => {
    expect(attributes()(createInput("(<i>foo</i><b>bar</b>)"))).toEqual([
      { name: "foo", value: "bar" },
    ]);
  });

  it("parses attributes", () => {
    expect(
      attributes()(createInput("(<i>foo</i><b>bar</b>,<i>baz</i><b>blah</b>)"))
    ).toEqual([
      { name: "foo", value: "bar" },
      { name: "baz", value: "blah" },
    ]);
  });

  it("skips garbage", () => {
    expect(
      attributes()(createInput("<strong>apple</strong>(<i>foo</i><b>bar</b>)"))
    ).toEqual([{ name: "foo", value: "bar" }]);
  });
});
