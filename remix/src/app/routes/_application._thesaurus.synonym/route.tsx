import { TopPage } from "../_application._thesaurus/TopPage.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";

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
