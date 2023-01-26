import * as cssSelect from "css-select";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { zip } from "lodash";
import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";
import * as wiktionary from "./wiktionary";

const apiUrl = "https://en.wiktionary.org/w/api.php";

interface IWiktionaryData {
  parse: {
    text: { ["*"]: string };
  };
}

export class WiktionaryWordSearcher implements IWordSearcher {
  // TODO Rewrite this as a real parser for robustness.
  // TODO Test this parser with some words (e.g. apple, sound, and read.)
  public async search(word: string): Promise<IWordDefinition[]> {
    word = word.trim();

    if (!word) {
      return [];
    }

    const response = await fetch(
      apiUrl +
        "?" +
        new URLSearchParams({
          action: "parse",
          format: "json",
          page: word,
        }).toString()
    );
    const json = (await response.json()) as IWiktionaryData;

    return wiktionary.parse(json.parse.text["*"]);
  }
}
