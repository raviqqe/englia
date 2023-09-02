import { ThesaurusPage } from "@/app/components/ThesaurusPage.jsx";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";

export const runtime = "edge";

export default (): JSX.Element => (
  <ThesaurusPage
    plural="antonyms"
    welcomeMessage={
      <WelcomeMessage emoji="❌" title="Antonyms">
        Enhance your language choices with Englia Antonyms. Discover a wealth of
        alternative words to elevate your writing and communication. Explore
        now!
      </WelcomeMessage>
    }
  />
);
