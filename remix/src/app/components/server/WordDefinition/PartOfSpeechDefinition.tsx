import * as domain from "@dictionary/domain";
import { LinkedText } from "../../LinkedText.jsx";
import { DefinitionAttributeList } from "./DefinitionAttributeList.jsx";
import { ExampleList } from "./ExampleList.jsx";
import { ExampleSwitch } from "./ExampleSwitch.jsx";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList.jsx";
import { QuotationList } from "./QuotationList.jsx";
import { QuotationListContent } from "./QuotationListContent.jsx";
import { QuotationSwitch } from "./QuotationSwitch.jsx";
import { ExampleProvider } from "./hooks/example.jsx";
import { QuotationProvider } from "./hooks/quotation.jsx";

const SwitchSpace = () => <>&nbsp;&nbsp;</>;

interface Props {
  actionable?: boolean;
  definition: domain.PartOfSpeechDefinition;
  variants: string[];
  word: string;
  partOfSpeech: string;
}

export const PartOfSpeechDefinition = ({
  actionable,
  definition: { attributes, description, quotations, subDefinitions },
  word,
  partOfSpeech,
  variants,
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
        <ExampleList
          attributes={attributes}
          description={description}
          partOfSpeech={partOfSpeech}
          variants={variants}
          word={word}
        />
        {!!quotations.length && (
          <QuotationList>
            <QuotationListContent
              quotations={quotations}
              variants={variants}
              word={word}
            />
          </QuotationList>
        )}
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
