import type { JSX } from "react";

// spell-checker: disable

export const Advertisement = (): JSX.Element => (
  <div>
    <script
      dangerouslySetInnerHTML={{
        __html: `aclib.runBanner({ zoneId: '10845214' })`,
      }}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: No other way.
      type="text/javascript"
    />
  </div>
);
