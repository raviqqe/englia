import { type Metadata } from "next";
import { type ReactNode } from "react";
import { Image } from "../components";
import { buildCanonicalUrl } from "../utilities";
import { ColorText } from "./ColorText";
import { Description } from "./Description";
import { Feature } from "./Feature";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Headline } from "./Headline";
import { Splash } from "./Splash";
import styles from "./layout.module.scss";
import configuration from "@/configuration.json";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/about"),
  },
};

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash>{children}</Splash>
    <Feature
      image={<Image alt="icon" height={100} src="/icon.svg" width={100} />}
      imagePosition="center"
    >
      <Headline>
        <ColorText color="green">Embrace</ColorText> Language{" "}
        <ColorText color="red">Mastery</ColorText>
      </Headline>
      <Description>
        Unleash your full language potential with InfiniDict's AI-driven
        capabilities. Dive into a world where words come to life, and learning
        becomes an enriching experience.
      </Description>
    </Feature>
    <Feature
      backgroundColor="blue"
      image={<Image alt="icon" height={100} src="/icon.svg" width={100} />}
      imagePosition="right"
    >
      <Headline>
        <ColorText color="red">Accelerate</ColorText> Your{" "}
        <ColorText color="green">Learning</ColorText> Journey
      </Headline>
      <Description>
        {configuration.name}'s rapid search and real-life examples empower you
        to understand words in context and broaden your vocabulary, making
        language learning more efficient and enjoyable.
      </Description>
    </Feature>
    <Feature
      backgroundColor="red"
      image={<Image alt="icon" height={100} src="/icon.svg" width={100} />}
      imagePosition="left"
    >
      <Headline>
        <ColorText color="blue">Personalize</ColorText> Your Word{" "}
        <ColorText color="green">Adventure</ColorText>
      </Headline>
      <Description>
        Customize your learning experience with tailored word lists and adaptive
        flashcards, specifically designed to cater to your unique language goals
        and interests.
      </Description>
    </Feature>
    <Feature
      backgroundColor="green"
      image={<Image alt="icon" height={100} src="/icon.svg" width={100} />}
      imagePosition="right"
    >
      <Headline>
        <ColorText color="red">Seamlessly</ColorText> Connected
      </Headline>
      <Description>
        Stay in sync with your language progress across multiple devices,
        ensuring your search history, word lists, and flashcards are always
        accessible, whenever and wherever you need them.
      </Description>
    </Feature>
    <Feature
      backgroundColor="blue"
      image={<Image alt="icon" height={100} src="/icon.svg" width={100} />}
      imagePosition="left"
    >
      <Headline>
        <ColorText color="blue">Uninterrupted</ColorText>{" "}
        <ColorText color="green">Learning</ColorText> Bliss
      </Headline>
      <Description>
        Immerse yourself in an ad-free environment with InfiniDict's premium
        plan, allowing you to focus solely on expanding your vocabulary and
        language skills without distractions.
      </Description>
    </Feature>
    <Footer />
  </main>
);
