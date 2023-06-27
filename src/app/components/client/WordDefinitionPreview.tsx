"use client";

import { use, cache, Suspense } from "react";
import { clientApiClient } from "@/main/client.js";
import { WordDefinitionPreview as Preview } from "../WordDefinitionPreview.js";
import { LoadingText } from "../LoadingText.jsx";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word)
);

const findDefinition = cache((word: string) =>
  clientApiClient.findSimpleWordDefinition(word)
);

const PartsOfSpeech = ({ word }: { word: string }): JSX.Element => (
  <PartOfSpeechList partsOfSpeech={use(listPartsOfSpeech(word))} />
);

const Description = ({ word }: { word: string }): JSX.Element => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>{use(findDefinition(word)).description}</>
);

interface Props {
  word: string;
  intensity?: number;
  prefetch?: boolean;
  synonymLinkDisabled?: boolean;
}

export const WordDefinitionPreview = ({
  word,
  ...props
}: Props): JSX.Element => (
  <Preview
    {...props}
    word={word}
    partsOfSpeech={
      <Suspense fallback={<LoadingText />}>
        <PartsOfSpeech word={word} />
      </Suspense>
    }
    description={
      <Suspense fallback={<LoadingText />}>
        <Description word={word} />
      </Suspense>
    }
  />
);
