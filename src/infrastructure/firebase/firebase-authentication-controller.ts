import { sleep } from "@raviqqe/hidash";
import { FirebaseError, type FirebaseApp } from "firebase/app";
import {
  type Auth,
  deleteUser,
  GoogleAuthProvider,
  browserPopupRedirectResolver,
  OAuthProvider,
  type AuthProvider,
  signInWithRedirect,
  getAuth,
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  signInWithPopup,
} from "firebase/auth";
import { isEdge, isFirefox, isIOS } from "react-device-detect";
import {
  AuthenticationProvider,
  type AuthenticationController,
} from "../authentication-controller";

const statusCheckDelay = 10;

export class FirebaseAuthenticationController
  implements AuthenticationController
{
  private signedIn: boolean | null = null;

  constructor(private readonly auth: Auth) {
    this.auth.onAuthStateChanged((user) => {
      this.signedIn = !!user;
    });
  }

  // https://github.com/firebase/firebase-js-sdk/issues/4946
  public static buildAuth(app: FirebaseApp): Auth {
    return this.isPopupAvailable()
      ? initializeAuth(app, {
          persistence: [
            indexedDBLocalPersistence,
            browserLocalPersistence,
            browserSessionPersistence,
          ],
        })
      : getAuth(app);
  }

  private static isPopupAvailable(): boolean {
    return !isFirefox && !isEdge && !isIOS;
  }

  public async signIn(providerType: AuthenticationProvider): Promise<void> {
    let provider: AuthProvider;

    switch (providerType) {
      case AuthenticationProvider.Apple:
        provider = new OAuthProvider("apple.com");
        break;
      case AuthenticationProvider.Google:
        provider = new GoogleAuthProvider();
        break;
      case AuthenticationProvider.Microsoft:
        provider = new OAuthProvider("microsoft.com");
        break;
    }

    try {
      if (FirebaseAuthenticationController.isPopupAvailable()) {
        await signInWithPopup(
          this.auth,
          provider,
          browserPopupRedirectResolver
        );
      } else {
        await signInWithRedirect(
          this.auth,
          provider,
          browserPopupRedirectResolver
        );
      }
    } catch (error) {
      if (
        error instanceof FirebaseError &&
        error.code === "auth/popup-closed-by-user"
      ) {
        return;
      }

      throw error;
    }
  }

  public async signOut(): Promise<void> {
    await this.auth.signOut();

    while (this.signedIn) {
      await sleep(statusCheckDelay);
    }
  }

  public async deleteAccount(): Promise<void> {
    const user = this.auth.currentUser;

    if (user) {
      await deleteUser(user);
    }
  }

  public async isSignedIn(): Promise<boolean> {
    while (this.signedIn === null) {
      await sleep(statusCheckDelay);
    }

    return this.signedIn;
  }
}
