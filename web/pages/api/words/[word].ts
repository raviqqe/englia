import type { NextApiRequest, NextApiResponse } from "next";

export default async (
  { query: { word } }: NextApiRequest,
  response: NextApiResponse<unknown>
): Promise<void> => {
  response.json(
    await (
      await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    ).json()
  );
};
