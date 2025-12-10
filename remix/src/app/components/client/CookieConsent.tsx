import configuration from "@dictionary/application/configuration";
import { useLocalStorage } from "@mantine/hooks";
import { useEffect } from "react";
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
