import { IErrorReporter } from "./infrastructure";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { GooglePlayPurchaseManager } from "./infrastructure/google-play-purchase-manager";
import { SentryErrorReporter } from "./infrastructure/sentry-error-reporter";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";

export interface IServerApplication {
  errorReporter: IErrorReporter;
  googlePlayPurchaseManager: GooglePlayPurchaseManager;
  wordSearcher: IWordSearcher;
}

export const initializeServerApplication =
  // eslint-disable-next-line @typescript-eslint/require-await
  async (): Promise<IServerApplication> => {
    const googlePlayDeveloperApiKey =
      process.env.GOOGLE_PLAY_DEVELOPER_API_KEY ?? "";
    const errorReporter = new SentryErrorReporter();

    return {
      errorReporter,
      googlePlayPurchaseManager: new GooglePlayPurchaseManager(
        googlePlayDeveloperApiKey,
        errorReporter
      ),
      wordSearcher: new FallbackWordSearcher(
        [new WiktionaryWordSearcher(), new FreeDictionaryWordSearcher()],
        errorReporter
      ),
    };
  };
