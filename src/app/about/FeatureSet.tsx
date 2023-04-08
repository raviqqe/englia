import classNames from "classnames";
import Image from "next/image";
import { Feature } from "./Feature";
import styles from "./FeatureSet.module.scss";
import { headlineFont } from "./utilities";
import configuration from "@/configuration.json";

const imageHeight = 200;

export const FeatureSet = (): JSX.Element => (
  <section className={styles.container} id="features">
    <h2 className={classNames(styles.title, headlineFont.className)}>
      Features
    </h2>
    <ul className={styles.features}>
      <Feature
        image={
          <Image
            alt="Rocket"
            height={imageHeight}
            placeholder="blur"
            src="/undraw/rocket.svg"
            width={1.2 * imageHeight}
          />
        }
        title="Fast word search"
      >
        {configuration.name} offers blazingly-fast word searches. You can find
        definitions you're looking for in a matter of seconds.
      </Feature>
      <Feature
        image={
          <Image
            alt="Multi-platform"
            height={imageHeight}
            placeholder="blur"
            src="/undraw/multi-platform.svg"
            width={1.74 * imageHeight}
          />
        }
        title="Multi-platform app"
      >
        {configuration.name} is designed to work seamlessly across all your
        devices. You can access your search history, word lists, and preferences
        no matter where you are.
      </Feature>
      <Feature
        image={
          <Image
            alt="Device sync"
            height={imageHeight}
            placeholder="blur"
            src="/undraw/sync.svg"
            width={1.2 * imageHeight}
          />
        }
        title="Device sync"
      >
        Our app lets you access your search history, word lists, and preferences
        from anywhere, thanks to its automatic device sync feature.
      </Feature>
      <Feature
        image={
          <Image
            alt="Study"
            height={imageHeight}
            placeholder="blur"
            src="/undraw/study.svg"
            width={imageHeight}
          />
        }
        title="No ads, no distractions"
      >
        Even a free plan of {configuration.name} doesn't come with any ads. We{" "}
        <s>hate</s> are not really interested in ads. Instead, we provide a
        premium plan for extra buffs.
      </Feature>
    </ul>
  </section>
);
