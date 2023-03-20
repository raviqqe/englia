"use client";

import { useWordList } from "../hooks/word-list";
import styles from "./page.module.scss";
import { Button } from "@/app/components";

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
