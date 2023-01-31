import { FirebaseInitializer } from "./infrastructure/firebase/firebase-initializer";
import configuration from "./configuration.json";
import { FirebaseAuthenticationController } from "./infrastructure/firebase/firebase-authentication-controller";
import { FirestoreSearchHistoryRepository } from "./infrastructure/firebase/firestore-search-history-repository";
import { IAuthenticationController } from "./infrastructure/authentication-controller";
import { ISearchHistoryRepository } from "./infrastructure/search-history-repository";

interface IApplication {
  authenticationController: IAuthenticationController;
  searchHistoryRepository: ISearchHistoryRepository;
}

export const main = async (): Promise<IApplication> => {
  const firebaseApp = await new FirebaseInitializer(
    configuration.firebase
  ).initialize();

  return {
    authenticationController: new FirebaseAuthenticationController(firebaseApp),
    searchHistoryRepository: new FirestoreSearchHistoryRepository(firebaseApp),
  };
};
