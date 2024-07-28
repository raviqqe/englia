import { useThesaurus } from "../_application._thesaurus/hooks/thesaurus.js";
import { TopPage } from "../_application._thesaurus/TopPage.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";

export default (): JSX.Element => {
  const { antonyms } = useThesaurus();

  return (
    <TopPage
      antonyms={antonyms}
      pluralTitle={antonyms ? "antonyms" : "synonyms"}
      welcomeMessage={
        antonyms ? (
          <WelcomeMessage emoji="🐜" title="Antonyms">
            Explore Englia Antonyms! Enrich your vocabulary and communication
            with our AI-powered antonym search. Discover contrasting words for
            greater expression. Elevate your language skills now!
          </WelcomeMessage>
        ) : (
          <WelcomeMessage emoji="🫶" title="Synonyms">
            Enhance your language choices with Englia Synonyms. Discover a
            wealth of alternative words to elevate your writing and
            communication. Explore now!
          </WelcomeMessage>
        )
      }
    />
  );
};
