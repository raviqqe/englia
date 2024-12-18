import * as domain from "@dictionary/domain";
import { type JSX } from "react";
import { LinkedText } from "../LinkedText.js";
import { DefinitionAttributeList } from "./DefinitionAttributeList.js";
import { ExampleList } from "./ExampleList.js";
import { ExampleSwitch } from "./ExampleSwitch.js";
import styles from "./PartOfSpeechDefinition.module.css";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList.js";
import { QuotationList } from "./QuotationList.js";
import { QuotationListContent } from "./QuotationListContent.js";
import { QuotationSwitch } from "./QuotationSwitch.js";
import { ExampleProvider } from "./hooks/example.js";
import { QuotationProvider } from "./hooks/quotation.js";

const SwitchSpace = () => <>&nbsp;&nbsp;</>;

interface Props {
  actionable?: boolean;
  definition: domain.PartOfSpeechDefinition;
  partOfSpeech: string;
  variants: string[];
  word: string;
}

export const PartOfSpeechDefinition = ({
  actionable,
  definition: { attributes, description, quotations, subDefinitions },
  partOfSpeech,
  variants,
  word,
}: Props): JSX.Element => (
  <ExampleProvider>
    <QuotationProvider>
      <div className={styles.container}>
        <p className={styles.definition}>
          {attributes.length > 0 && (
            <>
              <DefinitionAttributeList attributes={attributes} />{" "}
            </>
          )}
          {actionable ? <LinkedText>{description}</LinkedText> : description}
          {actionable && quotations.length > 0 && (
            <>
              <SwitchSpace />
              <QuotationSwitch />
            </>
          )}
          {actionable &&
            !subDefinitions.length &&
            domain.isDefinitionCommon(attributes) && (
              <>
                <SwitchSpace />
                <ExampleSwitch />
              </>
            )}
        </p>
        {quotations.length > 0 && (
          <QuotationList>
            <QuotationListContent
              quotations={quotations}
              variants={variants}
              word={word}
            />
          </QuotationList>
        )}
        <ExampleList
          attributes={attributes}
          description={description}
          partOfSpeech={partOfSpeech}
          variants={variants}
          word={word}
        />
        <PartOfSpeechDefinitionList
          actionable={actionable}
          component={PartOfSpeechDefinition}
          definitions={subDefinitions}
          partOfSpeech={partOfSpeech}
          variants={variants}
          word={word}
        />
      </div>
    </QuotationProvider>
  </ExampleProvider>
);
