"use client";

import { Button } from "@/app/components";
import styles from "./page.module.scss";
import { useWordList } from "../hooks/word-list";

export default (): JSX.Element => {
  const { next } = useWordList();

  return (
    <>
      <Button onClick={next} theme="secondary">
        Retry
      </Button>
      <p className={styles.message}>
        You went through all words in this list! 🎉
      </p>
    </>
  );
};
