import { TopPage } from "../TopPage.jsx";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";

export const runtime = "experimental-edge";

export default (): JSX.Element => (
  <TopPage
    antonyms={false}
    pluralTitle="synonyms"
    welcomeMessage={
      <WelcomeMessage emoji="🫶" title="Synonyms">
        Enhance your language choices with Englia Synonyms. Discover a wealth of
        alternative words to elevate your writing and communication. Explore
        now!
      </WelcomeMessage>
    }
  />
);
