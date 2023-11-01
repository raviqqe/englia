"use client";

import { use, cache, Suspense } from "react";
import { LoadingText } from "../LoadingText.jsx";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.jsx";
import { clientApiClient } from "@/main/client/client-api-client.js";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.jsx";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word),
);

const findDefinition = cache((word: string) =>
  clientApiClient.findSimpleWordDefinition(word),
);

const PartsOfSpeech = ({ word }: { word: string }): JSX.Element => (
  <PartOfSpeechList partsOfSpeech={use(listPartsOfSpeech(word))} />
);

const Description = ({ word }: { word: string }): JSX.Element => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <WordDefinitionPreviewDescription>
    {use(findDefinition(word))?.description}
  </WordDefinitionPreviewDescription>
);

type Props = Pick<
  PreviewProps,
  "className" | "word" | "synonymLinkDisabled" | "antonymLinkDisabled"
>;

export const WordDefinitionPreview = ({
  word,
  ...props
}: Props): JSX.Element => (
  <Preview
    {...props}
    description={
      <Suspense fallback={<LoadingText />}>
        <Description word={word} />
      </Suspense>
    }
    partsOfSpeech={
      <Suspense fallback={<LoadingText />}>
        <PartsOfSpeech word={word} />
      </Suspense>
    }
    word={word}
  />
);
