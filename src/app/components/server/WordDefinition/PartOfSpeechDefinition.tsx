import { LinkedText } from "../../LinkedText";
import { DefinitionAttributeList } from "./DefinitionAttributeList";
import { ExampleList } from "./ExampleList";
import { ExampleSwitch } from "./ExampleSwitch";
import styles from "./PartOfSpeechDefinition.module.scss";
import { PartOfSpeechDefinitionList } from "./PartOfSpeechDefinitionList";
import { QuotationList } from "./QuotationList";
import { QuotationSwitch } from "./QuotationSwitch";
import { ExampleProvider } from "./hooks/example";
import { QuotationProvider } from "./hooks/quotation";
import type * as domain from "@/domain";

interface Props {
  actionable?: boolean;
  definition: domain.PartOfSpeechDefinition;
  variants: string[];
  word: string;
}

export const PartOfSpeechDefinition = ({
  actionable,
  definition: { attributes, description, quotations, subDefinitions },
  word,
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
              &nbsp;&nbsp;
              <QuotationSwitch />
            </>
          )}
          {actionable &&
            !subDefinitions.length &&
            !attributes.some((attribute) => attribute.name === "obsolete") && (
              <>
                &nbsp;&nbsp;
                <ExampleSwitch />
              </>
            )}
        </p>
        <ExampleList definition={description} variants={variants} word={word} />
        <QuotationList
          quotations={quotations}
          variants={variants}
          word={word}
        />
        <PartOfSpeechDefinitionList
          actionable={actionable}
          component={PartOfSpeechDefinition}
          definitions={subDefinitions}
          variants={variants}
          word={word}
        />
      </div>
    </QuotationProvider>
  </ExampleProvider>
);
