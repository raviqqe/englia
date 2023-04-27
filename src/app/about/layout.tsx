import { type Metadata } from "next";
import { type ReactNode } from "react";
import { buildCanonicalUrl } from "../utilities";
import configuration from "@/configuration.json";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Splash } from "./Splash";
import styles from "./layout.module.scss";
import { Feature } from "./Feature";
import { Headline } from "./Headline";
import { Image } from "../components";
import { Description } from "./Description";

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
      image={<Image alt="icon" src="/icon.svg" height={100} width={100} />}
    >
      <Headline>Embrace Language Mastery</Headline>
      <Description>
        Unleash your full language potential with InfiniDict's AI-driven
        capabilities. Dive into a world where words come to life, and learning
        becomes an enriching experience.
      </Description>
    </Feature>
    <Feature
      image={<Image alt="icon" src="/icon.svg" height={100} width={100} />}
      imagePosition="center"
    >
      <Headline>Accelerate Your Learning Journey</Headline>
      <Description>
        {configuration.name}'s rapid search and real-life examples empower you
        to understand words in context and broaden your vocabulary, making
        language learning more efficient and enjoyable.
      </Description>
    </Feature>
    <Feature
      image={<Image alt="icon" src="/icon.svg" height={100} width={100} />}
      imagePosition="right"
    >
      <Headline>Personalize Your Word Adventure</Headline>
      <Description>
        Customize your learning experience with tailored word lists and adaptive
        flashcards, specifically designed to cater to your unique language goals
        and interests.
      </Description>
    </Feature>
    <Feature
      image={<Image alt="icon" src="/icon.svg" height={100} width={100} />}
      imagePosition="left"
    >
      <Headline>Seamlessly Connected</Headline>
      <Description>
        Stay in sync with your language progress across multiple devices,
        ensuring your search history, word lists, and flashcards are always
        accessible, whenever and wherever you need them.
      </Description>
    </Feature>
    <Feature
      image={<Image alt="icon" src="/icon.svg" height={100} width={100} />}
      imagePosition="center"
    >
      <Headline>Uninterrupted Learning Bliss</Headline>
      <Description>
        Immerse yourself in an ad-free environment with InfiniDict's premium
        plan, allowing you to focus solely on expanding your vocabulary and
        language skills without distractions.
      </Description>
    </Feature>
    <Footer />
  </main>
);
