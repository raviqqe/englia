"use client";

import { use, Suspense } from "react";
import { LoadingText } from "../LoadingText.jsx";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.jsx";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.jsx";
import { clientApiClient } from "@/main/client/client-api-client.js";

// TODO Use the `cache` API.
const listPartsOfSpeech = (word: string) =>
  clientApiClient.listPartsOfSpeech(word);

// TODO Use the `cache` API.
const findDefinition = (word: string) =>
  clientApiClient.findSimpleWordDefinition(word);

const PartsOfSpeech = ({ word }: { word: string }): JSX.Element => (
  <PartOfSpeechList partsOfSpeech={use(listPartsOfSpeech(word))} />
);

const Description = ({ word }: { word: string }): JSX.Element => (
  <WordDefinitionPreviewDescription>
    {use(findDefinition(word))?.description}
  </WordDefinitionPreviewDescription>
);

type Props = Pick<PreviewProps, "className" | "word">;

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
