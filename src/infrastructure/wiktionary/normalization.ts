const nonSquareBrackets = "[^\\]]*";

export const removeAnnotations = (text: string): string =>
  text
    .replace(
      new RegExp(
        `\\[${nonSquareBrackets}[0-9]{3,}${nonSquareBrackets}\\]`,
        "g"
      ),
      ""
    )
    .replace(new RegExp(`\\[[0-9]+\\]`, "g"), "")
    .replace(new RegExp(`\\[(from|see) ${nonSquareBrackets}\\]`, "g"), "")
    .replace(/,\s+,/g, ",")
    .replace(/\.\s+\./g, ".");
