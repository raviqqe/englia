import { FlatCard } from "./FlatCard.jsx";
import { WordDefinitionPreviewList } from "./WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./client.js";
import { serverApiClient } from "@/main/edge.js";

const limit = 10;

interface Props {
  prefetch?: boolean;
}

export const WordsOfTheDay = async ({
  prefetch,
}: Props): Promise<JSX.Element> => (
  <FlatCard title="Words of the day">
    <WordDefinitionPreviewList>
      {(await serverApiClient.listWordsOfTheDay())
        .reverse()
        .slice(0, limit)
        .map((word) => (
          <li key={word}>
            <WordDefinitionPreview prefetch={prefetch} word={word} />
          </li>
        ))}
    </WordDefinitionPreviewList>
  </FlatCard>
);
