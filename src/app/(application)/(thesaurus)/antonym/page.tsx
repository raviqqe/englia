import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";
import { TopPage } from "../TopPage.jsx";

export const runtime = "edge";

export default (): JSX.Element => (
  <TopPage
    pluralTitle="antonyms"
    welcomeMessage={
      <WelcomeMessage emoji="❌" title="Antonyms">
        Enhance your language choices with Englia Antonyms. Discover a wealth of
        alternative words to elevate your writing and communication. Explore
        now!
      </WelcomeMessage>
    }
  />
);
