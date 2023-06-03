"use client";

import { errorReporter } from "@/main/client.js";
import { useEffect } from "react";
import { Button, ErrorMessage } from "../components.js";
import styles from "./error.module.scss";

interface Props {
  error: Error;
  reset: () => void;
}

export default ({ error, reset }: Props) => {
  useEffect(() => {
    errorReporter.report(error);
  }, [error]);

  return (
    <div className={styles.container}>
      <ErrorMessage error={error} />
      <Button onClick={reset}>Try again</Button>
    </div>
  );
};
