import { TopPage } from "../TopPage.jsx";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";

export const runtime = "experimental-edge";

export default (): JSX.Element => (
  <TopPage
    antonyms
    pluralTitle="antonyms"
    welcomeMessage={
      <WelcomeMessage emoji="🐜" title="Antonyms">
        Explore Englia Antonyms! Enrich your vocabulary and communication with
        our AI-powered antonym search. Discover contrasting words for greater
        expression. Elevate your language skills now!
      </WelcomeMessage>
    }
  />
);
