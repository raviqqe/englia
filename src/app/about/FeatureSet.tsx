import { Feature } from "./Feature";
import styles from "./FeatureSet.module.scss";
import configuration from "@/configuration.json";

export const FeatureSet = (): JSX.Element => (
  <section className={styles.container}>
    <h2 className={styles.title}>Features</h2>
    <ul className={styles.features}>
      <Feature title="No ads, no distraction">
        Even a free plan of {configuration.name} doesn't come with any ads. We{" "}
        <s>hate</s> are not really interested in ads. Instead, a premium plan is
        provided for extra buffs.
      </Feature>
      <Feature title="Fast word search">
        {configuration.name} is one of the fastest English dictionary on the
        web. It works ubiquitously on your mobile devices and web browsers on
        desktops and laptops.
      </Feature>
      <Feature title="Device sync">
        You can synchronize dictionary data across your devices and web apps.
        Look back searched words anywhere anytime.
      </Feature>
      <Feature title="Infinite search history">
        You can synchronize dictionary data across your devices and web apps.
        Look back searched words anywhere anytime.
      </Feature>
    </ul>
  </section>
);
