"use client";

import { useAsync } from "react-use";
import styles from "./error.module.css";
import { Button } from "~/app/components/Button.jsx";
import { ErrorMessage } from "~/app/components/ErrorMessage.jsx";
import { errorReporter } from "~/main/client/error-reporter.js";

interface Props {
  error: Error;
  // TODO Use this `reset` function instead of full reload when it is fixed.
  reset: () => void;
}

export default ({ error }: Props): JSX.Element => {
  useAsync(async () => {
    await errorReporter.report(error);
  }, [error]);

  return (
    <div className={styles.container}>
      <ErrorMessage error={error} />
      <Button onClick={() => window.location.reload()}>Try again</Button>
    </div>
  );
};
