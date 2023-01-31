import configuration from "./configuration.json";
import { IAuthenticationController } from "./infrastructure/authentication-controller";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";
import { ISearchHistoryRepository } from "./infrastructure/search-history-repository";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { IWordSearcher } from "./infrastructure/word-searcher";

interface IClientApplication {
  authenticationController: IAuthenticationController;
  searchHistoryRepository: ISearchHistoryRepository;
}

interface IServerApplication {
  wordSearcher: IWordSearcher;
}

export const initializeClientApplication =
  async (): Promise<IClientApplication> => {
    const firebaseApp = await new FirebaseInitializer(
      configuration.firebase
    ).initialize();

    return {
      authenticationController: new FirebaseAuthenticationController(
        firebaseApp
      ),
      searchHistoryRepository: new FirestoreSearchHistoryRepository(
        firebaseApp
      ),
    };
  };

// eslint-disable-next-line @typescript-eslint/require-await
export const initializeServerApplication =
  async (): Promise<IServerApplication> => ({
    wordSearcher: new FallbackWordSearcher([
      new WiktionaryWordSearcher(),
      new FreeDictionaryWordSearcher(),
    ]),
  });
