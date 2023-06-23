"use client";

import { interleave } from "@raviqqe/hidash/array";
import { Suspense, use, cache } from "react";
import { Link } from "../Link.jsx";
import { LoadingText } from "../LoadingText.jsx";
import styles from "./WordDefinitionPreview.module.scss";
import { buildDefinitionUrl, buildSynonymUrl } from "@/app/utility.js";
import { clientApiClient } from "@/main/client.js";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word)
);

const findDefinition = cache((word: string) =>
  clientApiClient.findSimpleWordDefinition(word)
);

const PartOfSpeechList = ({ word }: { word: string }): JSX.Element => (
  <>
    {interleave(
      use(listPartsOfSpeech(word)).map((part) => (
        <span className={styles.partOfSpeech} key={part}>
          {part}
        </span>
      )),
      (index) => (
        <span className={styles.separator} key={index}>
          {" / "}
        </span>
      )
    )}
  </>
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
  prefetch,
  synonymLinkDisabled,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <h2 className={styles.title}>{word}</h2>
    <div className={styles.definition}>
      <div>
        <Suspense fallback={<LoadingText />}>
          <PartOfSpeechList word={word} />
        </Suspense>
      </div>
      <div className={styles.description}>
        <Suspense fallback={<LoadingText />}>
          <Description word={word} />
        </Suspense>
      </div>
    </div>
    <div className={styles.links}>
      <Link href={buildDefinitionUrl(word)} prefetch={prefetch}>
        Definition
      </Link>
      {!synonymLinkDisabled && (
        <>
          ・
          <Link href={buildSynonymUrl(word)} prefetch={prefetch}>
            Synonyms
          </Link>
        </>
      )}
    </div>
  </div>
);
