import configuration from "@dictionary/application/configuration";
import { useEffect } from "react";
import { useLocalStorage } from "@mantine/hooks";
import { toast } from "~/app/utility/client.js";

export const CookieConsent = (): null => {
  const [displayed, setDisplayed] = useLocalStorage({
    defaultValue: false,
    key: "cookie-consent-displayed",
  });

  useEffect(() => {
    if (!displayed) {
      toast(`${configuration.name} uses cookies to improve user experience.`, {
        permanent: true,
      });
      setDisplayed(true);
    }
  }, [displayed, setDisplayed]);

  return null;
};
