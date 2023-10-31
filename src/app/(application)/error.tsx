"use client";

import { useAsync } from "react-use";
import { Button } from "../components/Button.jsx";
import { ErrorMessage } from "../components/ErrorMessage.jsx";
import styles from "./error.module.scss";
import { errorReporter } from "@/main/client/error-reporter.js";

interface Props {
  error: Error;
  reset: () => void;
}

export default ({ error, reset }: Props): JSX.Element => {
  useAsync(async () => {
    await errorReporter.report(error);
  }, [error]);

  return (
    <div className={styles.container}>
      <ErrorMessage error={error} />
      <Button onClick={reset}>Try again</Button>
    </div>
  );
};
