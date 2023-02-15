import { Feature } from "./Feature";
import styles from "./Features.module.scss";
import configuration from "@/configuration.json";
import { SectionTitle } from "./SectionTitle";

export const Features = (): JSX.Element => (
  <section className={styles.container}>
    <SectionTitle>Features</SectionTitle>
    <ul className={styles.features}>
      <Feature
        description={
          <>
            {configuration.name} is one of the fastest English dictionary on the
            web. It works ubiquitously on your mobile devices and web browsers
            on desktops and laptops.
          </>
        }
        title="Fast Word Search"
      />
      <Feature description="hahahahah" title="Device Sync" />
    </ul>
  </section>
);
