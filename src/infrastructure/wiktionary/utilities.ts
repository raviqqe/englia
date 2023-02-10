export const removeAnnotations = (text: string): string =>
  text.replace(/\[[^\]]*\]/g, "");
