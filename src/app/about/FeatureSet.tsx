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
            alt="Multi-platform"
            height={imageHeight}
            src="/undraw/multi-platform.svg"
            width={1.2 * imageHeight}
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
            src="/undraw/sync.svg"
            width={1.33 * imageHeight}
          />
        }
        title="Device sync"
      >
        Our automatic device sync feature synchronizes your search history, word
        lists, etc. across your devices seamlessly. You can pick up right where
        you left off in another device.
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
        Enjoy an uninterrupted dictionary experience with our ad-free app. Say
        goodbye to distractions and focus on building your vocabulary.
      </Feature>
    </ul>
  </section>
);
