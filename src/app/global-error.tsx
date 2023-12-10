"use client";

import { errorReporter } from "@/main/client/error-reporter.js";
import { defaultImport } from "default-import";
import defaultError from "next/error.js";
import { useAsync } from "react-use";

const Error = defaultImport(defaultError);

export default ({ error }: { error: Error }): JSX.Element => {
  useAsync(async () => {
    await errorReporter.report(error);
  }, [error]);

  return (
    <html>
      <body>
        <Error statusCode={404} withDarkMode={true} />
      </body>
    </html>
  );
};
