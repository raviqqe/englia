import { TopPage } from "../TopPage.js";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.js";

export const runtime = "edge";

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
