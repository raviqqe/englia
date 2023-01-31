import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import configuration from "./configuration.json";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { IAuthenticationController } from "./infrastructure/authentication-controller";
import { ISearchHistoryRepository } from "./infrastructure/search-history-repository";
import { IWordSearcher } from "./infrastructure/word-searcher";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";
import { WiktionaryWordSearcher } from "./infrastructure/wiktionary-word-searcher";
import { FreeDictionaryWordSearcher } from "./infrastructure/free-dictionary-word-searcher";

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

export const initializeServerApplication =
  async (): Promise<IServerApplication> => {
    return {
      wordSearcher: new FallbackWordSearcher([
        new WiktionaryWordSearcher(),
        new FreeDictionaryWordSearcher(),
      ]),
    };
  };
