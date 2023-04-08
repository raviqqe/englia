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
            alt="Rocket"
            height={imageHeight}
            src="/undraw/multi-platform.svg"
            width={1.2 * imageHeight}
          />
        }
        title="Fast word search"
      >
        {configuration.name} is designed to work seamlessly across all your
        devices. You can access your search history, saved words, lists, and
        preferences no matter where you are.
      </Feature>
      <Feature
        image={
          <Image
            alt="Device sync"
            height={imageHeight}
            src="/undraw/sync.svg"
            width={1.2 * imageHeight}
          />
        }
        title="Device sync"
      >
        You can synchronize dictionary data across your devices and web apps. Go
        over searched words anywhere anytime.
      </Feature>
      <Feature
        image={
          <Image
            alt="Search history"
            height={imageHeight}
            src="/undraw/history.svg"
            width={1.1 * imageHeight}
          />
        }
        title="Infinite search history"
      >
        Review words you searched repeatedly if you can't remember them by
        looking at them once. (like me ;)
      </Feature>
      <Feature
        image={
          <Image
            alt="Study"
            height={imageHeight}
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
