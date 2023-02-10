const nonSquareBrackets = "[^\\]]*";

export const removeAnnotations = (text: string): string =>
  text.replace(
    new RegExp(`\\[${nonSquareBrackets}[0-9]{3,}${nonSquareBrackets}\\]`, "g"),
    ""
  );
