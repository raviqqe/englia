import definitionStyles from "../../about/page.module.css";
import styles from "../../about/layout.module.css";
import { Link } from "@/app/components/Link.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import { buildDefinitionUrl, queryRouteHeaders } from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";
import { LoaderFunctionArgs } from "@remix-run/node";
import { json, useLoaderData, useSearchParams } from "@remix-run/react";
import { Header } from "@/app/about/Header.jsx";
import { Splash } from "@/app/about/Splash.jsx";
import { FeatureList } from "@/app/about/FeatureList.jsx";
import { Feature } from "@/app/about/Feature.jsx";
import { Screenshot } from "@/app/about/Screenshot.jsx";
import { Description } from "@/app/about/Description.jsx";
import { Headline } from "@/app/about/Headline.jsx";
import { Image } from "@/app/about/Image.jsx";
import { ColorText } from "@/app/about/ColorText.jsx";
import configuration from "@dictionary/application/configuration";
import { GetStarted } from "@/app/about/GetStarted.jsx";
import { Footer } from "@/app/about/Footer.jsx";

const imageHeight = 250;
const defaultWord = "infinity";

//export const metadata: Metadata = {
//  alternates: {
//    canonical: buildCanonicalUrl("/about"),
//  },
//};

export const loader = async ({
  request,
}: LoaderFunctionArgs): Promise<Response> => {
  return json(
    await wordDefinitionFinder.find(
      new URL(request.url).searchParams.get("word") || defaultWord,
    ),
    queryRouteHeaders,
  );
};

export default (): JSX.Element => {
  const definition = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const word = searchParams.get("word") || defaultWord;

  return (
    <main className={styles.container}>
      <Header />
      <Splash>
        <div className={definitionStyles.container}>
          <div className={definitionStyles.definition}>
            {definition ? (
              <WordDefinition definition={definition} />
            ) : (
              <WordNotFoundMessage word={word} />
            )}
          </div>
          <div className={definitionStyles.linkContainer}>
            <Link href={buildDefinitionUrl(word)}>View in Web App</Link>
          </div>
        </div>
      </Splash>
      <FeatureList>
        <Feature
          image={
            <Screenshot
              alt="Desktop screenshot"
              height={720}
              phoneSrc="/screenshots/landing/phone/dictionary.webp"
              src="/screenshots/landing/desktop/dictionary.webp"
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
            {configuration.name}'s rapid search and real-life examples empower
            you to understand words in context and broaden your vocabulary,
            making language learning more efficient and enjoyable.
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
            Immerse yourself in an ad-free environment with {configuration.name}
            's premium plan, allowing you to focus solely on expanding your
            vocabulary and language skills without distractions.
          </Description>
        </Feature>
      </FeatureList>
      <GetStarted />
      <Footer />
    </main>
  );
};
