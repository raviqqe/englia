import { readFile } from "node:fs/promises";
import { type Input, many } from "@raviqqe/parsdown";
import type { ChildNode } from "domhandler";
import { parseDocument } from "htmlparser2";
import { describe, expect, it } from "vitest";
import {
  etymology,
  parentheses,
  parseDefinition,
  partOfSpeech,
  pronunciation,
  quotation,
  word,
  wordAttribute,
  wordAttributeAttributes,
  wordAttributes,
} from "./definition.js";
import { nodeInput } from "./utility.js";

const createInput = (html: string): Input<ChildNode> =>
  nodeInput(parseDocument(html).firstChild);

for (const page of [
  "about",
  "apple",
  "billy",
  "cannoneer",
  "Commonwealth",
  "conjunction",
  "cindynics",
  "destabilise",
  "difference",
  "discover",
  "doff",
  "email",
  "figure",
  "fire",
  "function",
  "given",
  "go",
  "hiking",
  "idiomatic",
  "intense",
  "major",
  "possess",
  "read",
  "rectangular",
  "savannah",
  "seventh-art",
  "Solanum",
  "sound",
  "sovereign",
  "suffocating",
  "synapse",
  "thirteener",
]) {
  it(`parses a page of ${page}`, async () => {
    expect(
      parseDefinition(await readFile(`test/definition/${page}.html`, "utf-8")),
    ).toMatchSnapshot();
  });
}

it("parses a pronunciation with a paragraph", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Pronunciation">Pronunciation</h3>
      <span />
    </div>
    <p>
      <span class="IPA">/foo/</span>
    </p>
  `;

  expect(pronunciation()(createInput(input))).toEqual("/foo/");
});

it("parses a pronunciation with a list", () => {
  const input = `
    <div class="mw-heading mw-heading4">
      <h4 id="Pronunciation">Pronunciation</h4>
    </div>
    <ul>
      <li>
        <span class="IPA">/foo/</span>
      </li>
    </ul>
  `;

  expect(pronunciation()(createInput(input))).toEqual("/foo/");
});

it("parses a pronunciation in a span with multiple classes", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Pronunciation">Pronunciation</h3>
      <span />
    </div>
    <p>
      <span class="IPA nowrap">/foo/</span>
    </p>
  `;

  expect(pronunciation()(createInput(input))).toEqual("/foo/");
});

it("parses an etymology", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Etymology">Etymology</h3>
    </div>
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
  `;

  expect(etymology()(createInput(input))).toEqual({
    partsOfSpeech: [
      {
        attributes: [],
        definitions: [],
        partOfSpeech: "noun",
      },
    ],
    pronunciation: null,
    word: "apple",
  });
});

it("parses etymologies", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Etymology">Etymology</h3>
    </div>
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
    <div class="mw-heading mw-heading3">
      <h3 id="Etymology">Etymology</h3>
    </div>
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
  `;

  expect(many(etymology())(createInput(input))).toEqual([
    {
      partsOfSpeech: [
        {
          attributes: [],
          definitions: [],
          partOfSpeech: "noun",
        },
      ],
      pronunciation: null,
      word: "apple",
    },
    {
      partsOfSpeech: [
        {
          attributes: [],
          definitions: [],
          partOfSpeech: "noun",
        },
      ],
      pronunciation: null,
      word: "apple",
    },
  ]);
});

it("parses an etymology with pronunciation", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Etymology">Etymology</h3>
    </div>
    <div class="mw-heading mw-heading3">
      <h3 id="Pronunciation">Pronunciation</h3>
    </div>
    <ul></ul>
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
  `;

  expect(etymology()(createInput(input))).toEqual({
    partsOfSpeech: [
      {
        attributes: [],
        definitions: [],
        partOfSpeech: "noun",
      },
    ],
    pronunciation: null,
    word: "apple",
  });
});

it("parses a part of speech", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
  `;

  expect(partOfSpeech()(createInput(input))).toEqual({
    partOfSpeech: {
      attributes: [],
      definitions: [],
      partOfSpeech: "noun",
    },
    word: "apple",
  });
});

it("parses parts of speech", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
    <div class="mw-heading mw-heading3">
      <h3 id="Verb">Verb</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
  `;

  expect(many(partOfSpeech())(createInput(input))).toEqual([
    {
      partOfSpeech: {
        attributes: [],
        definitions: [],
        partOfSpeech: "noun",
      },
      word: "apple",
    },
    {
      partOfSpeech: {
        attributes: [],
        definitions: [],
        partOfSpeech: "verb",
      },
      word: "apple",
    },
  ]);
});

it("parses parts of speech with garbage sections", () => {
  const input = `
    <div class="mw-heading mw-heading3">
      <h3 id="Noun">Noun</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
    <div class="mw-heading mw-heading4">
      <h4 id="Foo">Foo</h4>
    </div>
    <div class="mw-heading mw-heading3">
      <h3 id="Verb">Verb</h3>
    </div>
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
    <ol></ol>
  `;

  expect(many(partOfSpeech())(createInput(input))).toEqual([
    {
      partOfSpeech: {
        attributes: [],
        definitions: [],
        partOfSpeech: "noun",
      },
      word: "apple",
    },
    {
      partOfSpeech: {
        attributes: [],
        definitions: [],
        partOfSpeech: "verb",
      },
      word: "apple",
    },
  ]);
});

it("parses a word", () => {
  const input = `
    <p>
      <span class="headword-line">
        <strong class="headword">apple</strong>
      </span>
    </p>
  `;

  expect(word()(createInput(input))).toEqual({
    attributes: [],
    word: "apple",
  });
});

describe(wordAttributes.name, () => {
  it("parses an attribute", () => {
    expect(wordAttributes()(createInput("(<i>foo</i><b>bar</b>)"))).toEqual([
      { name: "foo", values: [{ attributes: [], value: "bar" }] },
    ]);
  });

  it("parses attributes", () => {
    expect(
      wordAttributes()(
        createInput("(<i>foo</i><b>bar</b>,<i>baz</i><b>blah</b>)"),
      ),
    ).toEqual([
      { name: "foo", values: [{ attributes: [], value: "bar" }] },
      { name: "baz", values: [{ attributes: [], value: "blah" }] },
    ]);
  });
});

describe(wordAttribute.name, () => {
  it("parses an attribute", () => {
    expect(wordAttribute()(createInput("<i>name</i><b>foo</b>"))).toEqual({
      name: "name",
      values: [{ attributes: [], value: "foo" }],
    });
  });

  it("parses an attribute with a space", () => {
    expect(wordAttribute()(createInput("<i>name</i> <b>foo</b>"))).toEqual({
      name: "name",
      values: [{ attributes: [], value: "foo" }],
    });
  });

  it("parses an attribute with an annotation", () => {
    expect(
      wordAttribute()(
        createInput("<i>name</i> <span>(</span>bar<span>)</span> <b>foo</b>"),
      ),
    ).toEqual({
      name: "name",
      values: [{ attributes: [{ name: "bar", values: [] }], value: "foo" }],
    });
  });

  it("fails to parse an attribute with an incomplete annotation", () => {
    expect(
      wordAttribute()(createInput("<i>name</i> <b>bar</b><span>)</span> foo")),
    ).toEqual({
      name: "name",
      values: [{ attributes: [], value: "bar" }],
    });
  });
});

describe(wordAttributeAttributes.name, () => {
  it("parses an attribute", () => {
    expect(
      wordAttributeAttributes()(createInput("<span>(</span>foo<span>)</span>")),
    ).toEqual([{ name: "foo", values: [] }]);
  });

  it("parses attributes", () => {
    expect(
      wordAttributeAttributes()(
        createInput("<span>(</span>foo, bar<span>)</span>"),
      ),
    ).toEqual([
      { name: "foo", values: [] },
      { name: "bar", values: [] },
    ]);
  });
});

describe(quotation.name, () => {
  it("parses a quotation in a wrong format", () => {
    expect(
      quotation()(
        createInput(`
          <li>
            <div class="citation-whole">
              <span class="cited-source">foo</span>
              <dl><dd></dd></dl>
            </div>
            <dl>
              <dd>bar</dd>
            </dl>
          </li>
        `),
      ),
    ).toEqual({ material: "foo", quotation: "bar" });
  });
});

describe(parentheses.name, () => {
  it("parses empty parentheses", () => {
    expect(
      parentheses()(createInput("<span>(</span><span>)</span>")),
    ).toHaveLength(2);
  });

  it("parses parentheses with a word", () => {
    expect(
      parentheses()(createInput("<span>(</span>foo<span>)</span>")),
    ).toHaveLength(3);
  });

  it("parses parentheses with words", () => {
    expect(
      parentheses()(createInput("<span>(</span>foo<br/>bar<span>)</span>")),
    ).toHaveLength(5);
  });
});
