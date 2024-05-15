import { type Metadata } from "next";
import { type ReactNode } from "react";
import { buildCanonicalUrl } from "../../app/utility.js";
import { ColorText } from "@/app/about/ColorText.jsx";
import { Description } from "@/app/about/Description.jsx";
import { Feature } from "@/app/about/Feature.jsx";
import { FeatureList } from "@/app/about/FeatureList.jsx";
import { Footer } from "@/app/about/Footer.jsx";
import { GetStarted } from "@/app/about/GetStarted.jsx";
import { Header } from "@/app/about/Header.jsx";
import { Headline } from "@/app/about/Headline.jsx";
import { Image } from "@/app/about/Image.jsx";
import { Screenshot } from "@/app/about/Screenshot.jsx";
import { Splash } from "@/app/about/Splash.jsx";
import styles from "@/app/about/layout.module.scss";
import configuration from "@/configuration.json";

const imageHeight = 250;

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
    <FeatureList>
      <Feature
        image={
          <Screenshot
            alt="Desktop screenshot"
            height={720}
            phoneSrc="/screenshots/landing/phone/dictionary.png"
            src="/screenshots/landing/desktop/dictionary.png"
            width={1280}
          />
        }
        imagePosition="bottom"
      >
        <Headline>Embrace Language Mastery</Headline>
        <Description>
          Unleash your full language potential with {configuration.name}'s
          AI-driven capabilities. Dive into a world where words come to life,
          and learning becomes an enriching experience.
        </Description>
      </Feature>
      <Feature
        backgroundColor="blue"
        image={
          <Image
            alt="Rocket"
            height={imageHeight}
            src="/undraw/rocket.svg"
            width={1.2 * imageHeight}
          />
        }
        imagePosition="right"
      >
        <Headline>
          <ColorText color="blue">Accelerate Your Learning Journey</ColorText>
        </Headline>
        <Description>
          {configuration.name}'s rapid search and real-life examples empower you
          to understand words in context and broaden your vocabulary, making
          language learning more efficient and enjoyable.
        </Description>
      </Feature>
      <Feature
        image={
          <Image
            alt="Customization"
            height={imageHeight}
            src="/undraw/customize.svg"
            width={1.17 * imageHeight}
          />
        }
        imagePosition="left"
      >
        <Headline>Personalize Your Word Adventure</Headline>
        <Description>
          Customize your learning experience with tailored word lists and
          adaptive flashcards, specifically designed to cater to your unique
          language goals and interests.
        </Description>
      </Feature>
      <Feature
        backgroundColor="green"
        image={
          <Image
            alt="Multi-platform"
            height={imageHeight}
            src="/undraw/multi-platform.svg"
            width={1.2 * imageHeight}
          />
        }
        imagePosition="right"
      >
        <Headline>
          <ColorText color="green">Seamlessly Connected</ColorText>
        </Headline>
        <Description>
          Stay in sync with your language progress across multiple devices,
          ensuring your search history, word lists, and flashcards are always
          accessible, whenever and wherever you need them.
        </Description>
      </Feature>
      <Feature
        backgroundColor="blue"
        image={
          <Image
            alt="Study"
            height={imageHeight}
            src="/undraw/study.svg"
            width={imageHeight}
          />
        }
        imagePosition="left"
      >
        <Headline>
          <ColorText color="blue">Uninterrupted Learning Bliss</ColorText>
        </Headline>
        <Description>
          Immerse yourself in an ad-free environment with {configuration.name}'s
          premium plan, allowing you to focus solely on expanding your
          vocabulary and language skills without distractions.
        </Description>
      </Feature>
    </FeatureList>
    <GetStarted />
    <Footer />
  </main>
);
