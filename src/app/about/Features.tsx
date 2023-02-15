import { Feature } from "./Feature";
import styles from "./Features.module.scss";
import configuration from "@/configuration.json";

export const Features = (): JSX.Element => (
  <section className={styles.container}>
    <h2 className={styles.title}>Features</h2>
    <ul className={styles.features}>
      <Feature
        title="Fast Word Search"
        description={
          <>
            {configuration.name}
            is one of the fastest English dictionary on the web. It works
            ubiquitously on your mobile devices and web browsers on desktops and
            laptops.
          </>
        }
      />
      <Feature title="Device Sync" description="hahahahah" />
    </ul>
  </section>
);
