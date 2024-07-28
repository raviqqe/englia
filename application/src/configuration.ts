export const name = "Englia";

export const title = "Englia - the AI-powered English dictionary";

export const subtitle = "The AI-powered English dictionary";

export const description =
  "Search, learn, and memorize English words with AI! The AI-powered English dictionary with examples, search history, word lists, flashcards, etc.";

export const author = "Yota Toyama";

export const email = "raviqqe@gmail.com";

export const domain = {
  main: "englia.app",
  node: "node.englia.app",
};

export const sitemap = {
  size: 50000,
};

export const inputPrefetchDelay = 100;

export const defaultWord = "infinity";
export const loaderWord = "loader";

export const limit = {
  wordLength: 64,
};
export const ai = {
  temperature: 0.1,
  example: {
    temperature: 1,
  },
};

export const wordsOfTheDay = {
  age: 86400,
};

export const searchHistory = {
  limit: 20,
  batchSize: 50,
  saveDelay: 5000,
};

export const wordDefinition = {
  version: 1,
};

export const thesaurus = {
  limit: 30,
  words: [
    "good",
    "bad",
    "big",
    "small",
    "tall",
    "short",
    "happy",
    "sad",
    "go",
    "find",
    "talk",
    "eat",
    "person",
    "idea",
  ],
};

export const wordList = {
  listBatchSize: 10,
  wordBatchSize: 50,
};

export const wordSuggestion = {
  limit: {
    wordCount: 10,
    wordLength: 16,
  },
};

export const similarWords = {
  limit: 10,
  version: 2,
};

export const subscription = {
  price: 1,
};

export const firebase = {
  proxyAuthDomain: "dictionary-d4b4f.firebaseapp.com",
  app: {
    apiKey: "AIzaSyCKhOpdVD6CfKAn5-xvuoVr7WQXeDhzzbE",
    projectId: "dictionary-d4b4f",
    storageBucket: "dictionary-d4b4f.appspot.com",
    messagingSenderId: "10219855167",
    appId: "1:10219855167:web:932c301eda6480f2ee078a",
    measurementId: "G-R09FGQNEEK",
  },
};

export const googlePlay = {
  projectId: "pc-api-6212867447094961227-547",
  packageName: "org.code2d.dictionary",
  serviceUrl: "https://play.google.com/billing",
  subscriptionId: "subscription",
};

export const sentry = {
  sdk: {
    dsn: "https://579c529647e74e0caf89c54fb7b11859@o260574.ingest.sentry.io/4504559868116992",
    profilesSampleRate: 1,
    tracesSampleRate: 1,
    replaysOnErrorSampleRate: 0,
    replaysSessionSampleRate: 0,
    ignoreErrors: ["NEXT_NOT_FOUND", "NEXT_REDIRECT", "Dynamic server usage"],
  },
  csp: {
    reportUri:
      "https://o260574.ingest.sentry.io/api/4504559868116992/security/?sentry_key=579c529647e74e0caf89c54fb7b11859",
  },
};

export const feedbackUrl = "https://forms.gle/cWgysshHH329RPki9";

export const warmUp = {
  duration: 60000,
  interval: 1000,
};

export const seo = {
  ignoredLinkWords: ["go", "here", "it", "more", "start", "this"],
};

export const bing = {
  indexNowKey: "1c91ee8e6cbe42fcb79250827d25d92d",
};

export const applicationLinks = {
  android:
    "https://play.google.com/store/apps/details?id=org.code2d.dictionary",
  ios: "https://apps.apple.com/ca/app/infinidict/id6446819780",
  windows: "https://www.microsoft.com/store/apps/9NWRV1V75S3K",
};

export const adSense = {
  client: "ca-pub-3202545350013263",
  slot: {
    light: "2728804108",
    dark: "9481876726",
  },
};

export const http = {
  page: {
    cacheAge: 14400,
    revalidationAge: 86400,
  },
  query: {
    cacheAge: 604800,
    revalidationAge: 7257600,
  },
};

export const cache = {
  initialization: {
    concurrency: 10,
  },
};

export const wiktionary = {
  definition: {
    version: 4,
  },
};

export const wikipedia = {
  page: {
    version: 4,
  },
};

export const fake = {
  listName: "Favorite words",
  example: {
    word: "bureaucratic",
    context: "politics",
    examples: [
      "The bureaucratic nature of the political system makes it difficult for new ideas to be implemented.",
      "Bureaucratic processes slow down decision-making in politics.",
      "The government's bureaucratic approach to healthcare reform has frustrated many citizens.",
    ],
  },
  words: [
    "astound",
    "distress",
    "wretched",
    "furlong",
    "destabilise",
    "endlessness",
    "uttermost",
    "destabilize",
    "excellence",
    "quality",
    "moderation",
    "moderating",
    "moderate",
    "acceptable",
    "proper",
    "official",
    "capitalist roader",
    "adjourn",
    "adjectival",
    "abridgement",
    "room",
    "compartment",
    "acknowledging",
    "maze",
    "capitalism",
    "capitalist",
    "revolution",
    "downtrodden",
    "party",
    "Communist",
    "function",
    "participle",
    "hinted",
    "implied",
    "general",
    "knowledge",
    "acknowledge",
    "hello",
    "GIF",
    "gif",
    "gaze",
    "resumed",
    "presumed",
    "bourgeois",
    "derogate",
    "derogatory",
    "testament",
    "assumed",
    "closest",
    "human",
    "example",
    "amplification",
    "increment",
    "incitement",
    "putting",
    "theater",
  ],
};
