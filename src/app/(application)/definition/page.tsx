import { type Metadata } from "next";
import { createTitle } from "@/app/utilities";
import { Title } from "@/app/components";
import { SearchPromotion } from "./SearchPromotion";

export const metadata: Metadata = { title: createTitle(["Search"]) };

export default (): JSX.Element => (
  <>
    <Title>Definitions</Title>
    <div className={styles.promotion}>
      <SearchPromotion />
    </div>
  </>
);
