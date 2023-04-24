import { type ReactNode } from "react";
import { FeatureContainer } from "./Feature/FeatureContainer.js";
import styles from "./Feature.module.scss.js";

interface Props {
  title: ReactNode;
  image: ReactNode;
  children: ReactNode;
}

export const Feature = ({ title, image, children }: Props): JSX.Element => (
  <FeatureContainer>
    <div className={styles.image}>{image}</div>
    <h3 className={styles.title}>{title}</h3>
    <p className={styles.description}>{children}</p>
  </FeatureContainer>
);
