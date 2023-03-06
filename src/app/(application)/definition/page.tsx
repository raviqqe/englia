import { type Metadata } from "next";
import { createTitle } from "@/app/utilities";
import { Title } from "@/app/components";
import { SearchPromotion } from "./SearchPromotion";
import styles from "./page.module.scss";

export const metadata: Metadata = { title: createTitle(["Definitions"]) };

export default (): JSX.Element => (
  <>
    <Title>Definitions</Title>
    <div className={styles.promotion}>
      <SearchPromotion />
    </div>
  </>
);
