import { Feature } from "./Feature";
import styles from "./FeatureSet.module.scss";
import configuration from "@/configuration.json";

export const FeatureSet = (): JSX.Element => (
  <section className={styles.container}>
    <h2 className={styles.title}>Features</h2>
    <ul className={styles.features}>
      <Feature
        description={
          <>
            {configuration.name} is one of the fastest English dictionary on the
            web. It works ubiquitously on your mobile devices and web browsers
            on desktops and laptops.
          </>
        }
        title="Fast word search"
      />
      <Feature
        description={
          <>
            You can synchronize dictionary data across your devices and web
            apps. Look back searched words anywhere anytime.
          </>
        }
        title="Device sync"
      />
    </ul>
  </section>
);
