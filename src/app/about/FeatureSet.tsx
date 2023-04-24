import classNames from "classnames";
import { Feature } from "./Feature.js";
import styles from "./FeatureSet.module.scss.js";
import { headlineFont } from "./utilities.js";
import { Image } from "@/app/components.js";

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
        Our app offers blazingly-fast word searches. You can find definitions
        you're looking for in a matter of seconds.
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
        Our app is designed to work across all your devices. You can access your
        search history, word lists, and preferences no matter where you are.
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
        Our automatic device sync feature synchronizes your data across your
        devices seamlessly. You can pick up right where you left off on another
        device.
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
        title="Infinite remote storage"
      >
        With our app's infinite remote storage, you can save any amount of your
        search history and word lists that are always available on any devices.
      </Feature>
    </ul>
  </section>
);
