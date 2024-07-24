import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import {
  Await,
  type MetaFunction,
  useLoaderData,
  useSearchParams,
} from "@remix-run/react";
import {
  defer,
  type TypedDeferredData,
  type LinksFunction,
  type LoaderFunctionArgs,
} from "@remix-run/server-runtime";
import { Suspense } from "react";
import { ColorText } from "./ColorText.js";
import { Description } from "./Description.js";
import { Feature } from "./Feature.js";
import { FeatureList } from "./FeatureList.js";
import { Footer } from "./Footer.js";
import { GetStarted } from "./GetStarted.js";
import { Header } from "./Header.js";
import { Headline } from "./Headline.js";
import { Image } from "./Image.js";
import { Screenshot } from "./Screenshot.js";
import { Splash } from "./Splash.js";
import styles from "./layout.module.scss";
import definitionStyles from "./route.module.css";
import { Link } from "~/app/components/Link.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import {
  buildCanonicalUrl,
  buildDefinitionUrl,
  mergeMeta,
} from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";
import { Loading } from "~/app/components/Loading.js";

const defaultWord = "infinity";

export const loader = ({
  request,
}: LoaderFunctionArgs): TypedDeferredData<{
  definition: Promise<domain.WordDefinition | null>;
}> =>
  defer({
    definition: wordDefinitionFinder.find(
      new URL(request.url).searchParams.get("word") ?? defaultWord,
    ),
  });

const imageHeight = 250;

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [
    { title: configuration.title },
    {
      content: configuration.description,
      name: "description",
    },
  ]);

export const links: LinksFunction = () => [
  {
    href: buildCanonicalUrl("/about"),
    rel: "canonical",
  },
];

export default (): JSX.Element => {
  const [parameters] = useSearchParams();
  const { definition } = useLoaderData<typeof loader>();

  const word = parameters.get("word") ?? defaultWord;

  return (
    <main className={styles.container}>
      <Header />
      <Splash>
        <div className={definitionStyles.container}>
          <div className={definitionStyles.definition}>
            <Suspense fallback={<Loading />}>
              <Await resolve={definition}>
                {(definition) =>
                  definition ? (
                    <WordDefinition definition={definition} />
                  ) : (
                    <WordNotFoundMessage word={word} />
                  )
                }
              </Await>
            </Suspense>
          </div>
          <div className={definitionStyles.linkContainer}>
            <Link to={buildDefinitionUrl(word)}>View in Web App</Link>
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
