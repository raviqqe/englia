import configuration from "@dictionary/application/configuration";
import { useLocalStorage } from "@mantine/hooks";
import { useDebounce } from "@raviqqe/react-hooks";
import { toast } from "~/app/utility/client.js";

const delay = 500;

export const CookieConsent = (): null => {
  const [displayed, setDisplayed] = useLocalStorage({
    defaultValue: false,
    key: "cookie-consent-displayed",
  });

  useDebounce(delay, () => {
    if (!displayed) {
      toast(`${configuration.name} uses cookies to improve user experience.`, {
        permanent: true,
      });
      setDisplayed(true);
    }
  }, [displayed, setDisplayed]);

  return null;
};
