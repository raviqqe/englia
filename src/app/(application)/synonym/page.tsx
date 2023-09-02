import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";
import { ThesaurusPage } from "@/app/components/server/ThesaurusPage.jsx";

export const runtime = "edge";

export default (): JSX.Element => (
  <ThesaurusPage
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
