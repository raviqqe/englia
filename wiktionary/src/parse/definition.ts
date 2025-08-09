import {
  type Attribute,
  type AttributeValue,
  type Etymology,
  normalizeText,
  type PartOfSpeech,
  type PartOfSpeechDefinition,
  type Quotation,
  type WordDefinition,
} from "@dictionary/domain";
import { compact } from "@raviqqe/loscore";
import {
  any,
  choice,
  lazy,
  many,
  many1,
  map,
  not,
  option,
  type Parser,
  prefix,
  section,
  separatedBy,
  sequence,
  surrounded,
  token,
} from "@raviqqe/parsdown";
import * as cssSelect from "css-select";
import { type ChildNode } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { removeCitationLinks } from "../normalization.js";
import {
  convertNodesToText,
  element,
  hasAnyTag,
  hasClass,
  hasTag,
  inner,
  isElement,
  nodeInput,
  skipTo,
} from "./utility.js";

interface Language {
  etymologies: Etymology[];
  id: string;
}

const multiLineSeparator = " / ";
const languageIds = ["English", "Translingual"];

export const parseDefinition = (html: string): WordDefinition | null => {
  const node = parseDocument(html).firstChild;

  if (!isElement(node)) {
    return null;
  }

  const languages = page()(nodeInput(node.firstChild));
  const [language] = [
    ...compact(
      languageIds.map((id) => languages.find((language) => language.id === id)),
    ),
  ];

  return language ? { etymologies: language.etymologies } : null;
};

const page = (): Parser<ChildNode, Language[]> => many(language());

const language = (): Parser<ChildNode, Language> =>
  map(
    prefix(
      many(not(languageHead())),
      section(
        languageHead(),
        choice(
          map(
            sequence<ChildNode, [string | null, Etymology[]]>(
              option(pronunciation()),
              many1(etymology()),
            ),
            ([defaultPronunciation, etymologies]) =>
              etymologies.map((etymology) => ({
                ...etymology,
                pronunciation: etymology.pronunciation ?? defaultPronunciation,
              })),
          ),
          map(unwrappedEtymology(), (etymology) => [etymology]),
        ),
      ),
    ),
    ([id, etymologies]) => ({ etymologies, id }),
  );

const languageHead = () =>
  inner(
    element((node) => hasClass(node, "mw-heading2")),
    skipTo(languageId()),
  );

const languageId = () =>
  map(
    element((element) => domutils.hasAttrib(element, "id")),
    (element) => domutils.getAttributeValue(element, "id") ?? "",
  );

export const etymology = (): Parser<ChildNode, Etymology> =>
  map(
    prefix(
      many(not(etymologyHead())),
      section(etymologyHead(), unwrappedEtymology()),
    ),
    ([, etymology]) => etymology,
  );

const unwrappedEtymology = (): Parser<ChildNode, Etymology> =>
  map(
    sequence(option(pronunciation()), many1(partOfSpeech())),
    ([pronunciation, partsOfSpeech]): Etymology => ({
      partsOfSpeech: partsOfSpeech.map(({ partOfSpeech }) => partOfSpeech),
      pronunciation,
      word: partsOfSpeech[0]?.word ?? "",
    }),
  );

const etymologyHead = (): Parser<ChildNode, unknown> =>
  inner(
    element((node) => hasClass(node, "mw-heading3")),
    skipTo(element((node) => !!node.attribs.id?.startsWith("Etymology"))),
  );

export const word = (): Parser<
  ChildNode,
  { attributes: Attribute[]; word: string }
> =>
  map(
    prefix(
      many(
        token(
          (node: ChildNode) =>
            node.type === ElementType.Text ||
            (node.type === ElementType.Tag &&
              !(hasTag(node, "p") || hasClass(node, "mw-heading"))),
        ),
      ),
      inner(
        element((element) => hasTag(element, "p")),
        inner(
          skipTo(
            element(
              (element) =>
                hasTag(element, "span") && hasClass(element, "headword-line"),
            ),
          ),
          sequence(
            inner(
              skipTo(
                element(
                  (element) =>
                    (hasTag(element, "strong") &&
                      hasClass(element, "headword")) ||
                    (hasTag(element, "span") &&
                      // spell-checker: disable-next-line
                      hasClass(element, "infl-inline")),
                ),
              ),
              choice<ChildNode, [ChildNode[], [ChildNode]]>(
                many1(
                  token((node) => domutils.isText(node) || hasTag(node, "a")),
                ),
                sequence(any()),
              ),
            ),
            option(skipTo(wordAttributes())),
          ),
        ),
      ),
    ),
    ([element, attributes]) => ({
      attributes: attributes ?? [],
      word: normalizeText(domutils.textContent(element)),
    }),
  );

export const wordAttributes = (): Parser<ChildNode, Attribute[]> =>
  surrounded(
    leftParenthesis(),
    separatedBy(wordAttribute(), comma()),
    rightParenthesis(),
  );

export const wordAttribute = (): Parser<ChildNode, Attribute> =>
  map(
    sequence(
      wordAttributeName(),
      separatedBy(wordAttributeValue(), prefix(many(blank()), text("or"))),
    ),
    ([name, values]) => ({ name, values }),
  );

const wordAttributeName = (): Parser<ChildNode, string> =>
  map(
    token((node: ChildNode) => hasTag(node, "i")),
    (name) => normalizeText(domutils.textContent(name)),
  );

const wordAttributeValue = (): Parser<ChildNode, AttributeValue> =>
  map(
    prefix(
      many(blank()),
      sequence(
        option(wordAttributeAttributes()),
        prefix(
          many(blank()),
          token((node: ChildNode) => hasTag(node, "b")),
        ),
      ),
    ),
    ([attributes, value]) => ({
      attributes: attributes ?? [],
      value: normalizeText(domutils.textContent(value)),
    }),
  );

export const wordAttributeAttributes = (): Parser<ChildNode, Attribute[]> =>
  prefix(
    many(blank()),
    surrounded(
      leftParenthesis(),
      map(many(not(rightParenthesis())), (nodes) =>
        nodes
          .map(domutils.textContent)
          .join("")
          .split(",")
          .map((name) => ({
            name: normalizeText(name),
            values: [],
          })),
      ),
      rightParenthesis(),
    ),
  );

export const pronunciation = (): Parser<ChildNode, string | null> =>
  map(
    prefix(
      many(not(choice(pronunciationHead(), etymologyHead()))),
      section(
        pronunciationHead(),
        skipTo(choice(pronunciationList(), pronunciationParagraph())),
      ),
    ),
    ([, pronunciation]) => pronunciation,
  );

const pronunciationList = (): Parser<ChildNode, string | null> =>
  map(
    token((node: ChildNode) => hasTag(node, "ul")),
    findIpaPronunciation,
  );

const pronunciationParagraph = (): Parser<ChildNode, string | null> =>
  map(
    token((node: ChildNode) => hasTag(node, "p")),
    findIpaPronunciation,
  );

const findIpaPronunciation = (node: ChildNode): string | null =>
  cssSelect
    .selectAll('span[class="IPA"]', node)
    .map(domutils.textContent)
    .find((text) => text.startsWith("/") && text.endsWith("/")) ?? null;

const pronunciationHead = () =>
  inner(
    element(
      (node) => hasClass(node, "mw-heading3") || hasClass(node, "mw-heading4"),
    ),
    skipTo(
      element(
        (node) =>
          (hasTag(node, "h3") || hasTag(node, "h4")) &&
          !!node.attribs.id?.startsWith("Pronunciation"),
      ),
    ),
  );

export const partOfSpeech = (): Parser<
  ChildNode,
  { partOfSpeech: PartOfSpeech; word: string }
> =>
  map(
    prefix(
      many(not(sequence(partOfSpeechHead(), word()))),
      section(partOfSpeechHead(), sequence(word(), definitions())),
    ),
    ([partOfSpeech, [{ attributes, word }, definitions]]) => ({
      partOfSpeech: {
        attributes,
        definitions,
        partOfSpeech,
      },
      word,
    }),
  );

const partOfSpeechHead = (): Parser<ChildNode, string> =>
  map(
    inner(
      element(
        (node) =>
          hasClass(node, "mw-heading3") || hasClass(node, "mw-heading4"),
      ),
      skipTo(
        element((element) => hasTag(element, "h3") || hasTag(element, "h4")),
      ),
    ),
    (element) => domutils.textContent(element).toLowerCase(),
  );

const definitions = (): Parser<ChildNode, PartOfSpeechDefinition[]> =>
  inner(
    skipTo(element((element) => hasTag(element, "ol"))),
    many(definition()),
  );

const definition = (): Parser<ChildNode, PartOfSpeechDefinition> =>
  inner(
    skipTo(
      element(
        (element) => hasTag(element, "li") && element.children.length > 0,
      ),
    ),
    map(
      sequence(
        many(blank()),
        option(definitionAttributes()),
        textLike(),
        option(quotations()),
        lazy(() => option(definitions())),
      ),
      ([, attributes, description, quotations, subDefinitions]) => ({
        attributes: attributes ?? [],
        description: description.replace(/^:$/, ""),
        // TODO Parse examples.
        // https://github.com/raviqqe/dictionary/issues/857
        examples: [],
        quotations: quotations ?? [],
        subDefinitions: subDefinitions ?? [],
      }),
    ),
  );

const definitionAttributes = (): Parser<ChildNode, Attribute[]> =>
  prefix(
    many(blank()),
    inner(
      skipTo(
        element(
          (element) =>
            hasTag(element, "span") && hasClass(element, "usage-label-sense"),
        ),
      ),
      surrounded(
        leftParenthesis(),
        inner(
          element((element) => hasClass(element, "ib-content")),
          separatedBy(definitionAttribute(), comma()),
        ),
        rightParenthesis(),
      ),
    ),
  );

const definitionAttribute = (): Parser<ChildNode, Attribute> =>
  map(many1(not<ChildNode>(comma())), (nodes) => ({
    name: convertNodesToText(nodes),
    values: [],
  }));

const quotations = (): Parser<ChildNode, Quotation[]> =>
  inner(
    skipTo(element((element) => hasTag(element, "ul"))),
    map(many(quotation()), (values) => [...compact(values)]),
  );

export const quotation = (): Parser<ChildNode, Quotation | null> =>
  inner(
    skipTo(element((element) => hasTag(element, "li"))),
    option(
      choice(
        unwrappedQuotation(),
        inner(skipTo(citationWhole()), unwrappedQuotation()),
      ),
    ),
  );

const unwrappedQuotation = (): Parser<ChildNode, Quotation | null> =>
  skipTo(
    map(
      sequence(
        quotationMaterial(),
        skipTo(
          inner(
            element((element) => hasTag(element, "dl")),
            many1(skipTo(quotationLine())),
          ),
        ),
      ),
      ([material, lines]) =>
        material && lines.length
          ? {
              material,
              quotation: normalizeText(
                [...compact(lines)].join(multiLineSeparator),
              ),
            }
          : null,
    ),
  );

const quotationMaterial = () =>
  map(
    choice<ChildNode, [string, string]>(
      skipTo(extractText(citationWhole())),
      textLike(),
    ),
    (text) => normalizeText(removeCitationLinks(text.replace(/:$/, ""))),
  );

const citationWhole = () =>
  element(
    (element) => hasTag(element, "div") && hasClass(element, "citation-whole"),
  );

const quotationLine = (): Parser<ChildNode, string> =>
  extractText(token((node: ChildNode) => hasTag(node, "dd")));

export const parentheses = (): Parser<ChildNode, ChildNode[]> =>
  map(
    sequence(
      leftParenthesis(),
      many(
        choice(
          lazy(() => parentheses()),
          not(rightParenthesis()),
        ),
      ),
      rightParenthesis(),
    ),
    (nodes) => nodes.flat(2),
  );

const leftParenthesis = () => text("(");

const rightParenthesis = () => text(")");

const comma = () => text(",");

const textLike = (): Parser<ChildNode, string> => extractText(textLikeNodes());

const textLikeNodes = (): Parser<ChildNode, ChildNode[]> =>
  map(
    many1(
      choice<ChildNode, [null, ChildNode[], ChildNode]>(
        map(
          choice(wikipediaLink(), mathAnnotation(), superscript()),
          () => null,
        ),
        inner(
          element((element) => !isBlock(element)),
          lazy(() => textLikeNodes()),
        ),
        token((node: ChildNode) => !isBlock(node)),
      ),
    ),
    (values) => [...compact(values)].flat(),
  );

const extractText = (parser: Parser<ChildNode, ChildNode | ChildNode[]>) =>
  map(parser, (nodes) =>
    convertNodesToText(Array.isArray(nodes) ? nodes : [nodes]),
  );

const isBlock = (node: ChildNode) => hasAnyTag(node, ["div", "dl", "ul", "ol"]);

const wikipediaLink = () =>
  inner(
    element((element) => hasTag(element, "sup")),
    // spell-checker: disable-next-line
    element((element) => hasTag(element, "a") && hasClass(element, "extiw")),
  );

const mathAnnotation = () =>
  element((element) => hasTag(element, "annotation"));

const superscript = () =>
  element((element) => {
    const string = domutils.textContent(element);

    return (
      hasTag(element, "sup") && string.startsWith("[") && string.endsWith("]")
    );
  });

const blank = (): Parser<ChildNode, unknown> =>
  choice(
    text(""),
    token((node: ChildNode) => hasTag(node, "div")),
  );

const text = (text: string): Parser<ChildNode, ChildNode> =>
  token((node: ChildNode) => domutils.textContent(node).trim() === text);
