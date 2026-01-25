import type { JSX } from "react";

// spell-checker: disable

export const Advertisement = (): JSX.Element => (
  <div>
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: No other way.
      dangerouslySetInnerHTML={{
        __html: `aclib.runBanner({ zoneId: '10845214' })`,
      }}
      type="text/javascript"
    />
  </div>
);
