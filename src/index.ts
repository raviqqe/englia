import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import configuration from "./configuration.json";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { IAuthenticationController } from "./infrastructure/authentication-controller";
import { ISearchHistoryRepository } from "./infrastructure/search-history-repository";
import { IWordSearcher } from "./infrastructure/word-searcher";
import { FallbackWordSearcher } from "./infrastructure/fallback-word-searcher.ts";

interface IApplication {
  authenticationController: IAuthenticationController;
  searchHistoryRepository: ISearchHistoryRepository;
  wordSearcher: IWordSearcher;
}

export const main = async (): Promise<IApplication> => {
  const firebaseApp = await new FirebaseInitializer(
    configuration.firebase
  ).initialize();

  return {
    authenticationController: new FirebaseAuthenticationController(firebaseApp),
    searchHistoryRepository: new FirestoreSearchHistoryRepository(firebaseApp),
    wordSearcher: new FallbackWordSearcher([]),
  };
};
