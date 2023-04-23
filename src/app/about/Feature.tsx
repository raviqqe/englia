import { type ReactNode } from "react";
import styles from "./Feature.module.scss";
import { FeatureContainer } from "./Feature/FeatureContainer";

interface Props {
  title: ReactNode;
  image: ReactNode;
  children: ReactNode;
}

export const Feature = ({ title, image, children }: Props): JSX.Element => {
  return (
    <FeatureContainer>
      <div className={styles.image}>{image}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{children}</p>
    </FeatureContainer>
  );
};
