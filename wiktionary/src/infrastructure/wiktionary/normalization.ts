const nonSquareBrackets = "[^\\]]*";
const citationLink = "→[a-z]+,?";

export const removeAnnotations = (text: string): string =>
  text
    .replace(
      new RegExp(
        `\\[${nonSquareBrackets}[0-9]{3,}${nonSquareBrackets}\\]`,
        "g",
      ),
      "",
    )
    .replace(/\[(|.*( |-|–))[0-9]+th .*\]/g, "")
    .replace(/\[[0-9]+\]/g, "")
    .replace(new RegExp(`\\[(from|see) ${nonSquareBrackets}\\]`, "g"), "")
    .replace(/\(can .*[a-z]\?\)/is, "")
    .replace(/,\s+,/g, ",")
    .replace(/\.\s+\./g, ".");

export const removeCitationLinks = (text: string): string =>
  removeAnnotations(
    text
      .replace(new RegExp(`\\(${citationLink}\\)`, "gi"), "")
      .replace(new RegExp(citationLink, "gi"), "")
      .replace(/,\s*(;|$)/, "$1"),
  );
