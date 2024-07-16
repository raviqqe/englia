"use client";

import { defaultImport } from "default-import";
import defaultError from "next/error.js";
import { useAsync } from "react-use";
import { errorReporter } from "@/main/client/error-reporter.js";

const Error = defaultImport(defaultError);

export default ({ error }: { error: Error }): JSX.Element => {
  useAsync(async () => {
    await errorReporter.report(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <Error statusCode={404} withDarkMode />
      </body>
    </html>
  );
};
