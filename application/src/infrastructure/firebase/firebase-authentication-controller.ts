import type { AuthenticationProvider } from "@dictionary/domain";
import { sleep } from "@raviqqe/loscore/async";
import { type FirebaseApp, FirebaseError } from "firebase/app";
import {
  type Auth,
  type AuthProvider,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  browserSessionPersistence,
  deleteUser,
  GoogleAuthProvider,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
  OAuthProvider,
  signInWithPopup,
  signInWithRedirect,
} from "firebase/auth";
import { isEdge, isFirefox, isIOS, isSafari } from "react-device-detect";
import type { AuthenticationController } from "../authentication-controller.js";

const statusCheckDelay = 10;

export class FirebaseAuthenticationController
  implements AuthenticationController
{
  private readonly auth: Auth;
  private signedIn: boolean | null = null;

  public constructor(auth: Auth) {
    this.auth = auth;
    this.auth.onAuthStateChanged((user) => {
      this.signedIn = !!user;
    });
  }

  // https://github.com/firebase/firebase-js-sdk/issues/4946
  public static buildAuth(app: FirebaseApp): Auth {
    return FirebaseAuthenticationController.isPopupAvailable()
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
    return !isFirefox && !isEdge && !isSafari && !isIOS;
  }

  public async signIn(providerType: AuthenticationProvider): Promise<void> {
    let provider: AuthProvider;

    switch (providerType) {
      case "apple":
        provider = new OAuthProvider("apple.com");
        break;
      case "google":
        provider = new GoogleAuthProvider();
        break;
      case "microsoft":
        provider = new OAuthProvider("microsoft.com");
        break;
    }

    try {
      await (FirebaseAuthenticationController.isPopupAvailable()
        ? signInWithPopup
        : signInWithRedirect)(
        this.auth,
        provider,
        browserPopupRedirectResolver,
      );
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

  public getUserId(): string | null {
    return this.auth.currentUser?.email?.includes("raviqqe")
      ? (this.auth.currentUser?.uid ?? null)
      : null;
  }

  public async isSignedIn(): Promise<boolean> {
    while (this.signedIn === null) {
      await sleep(statusCheckDelay);
    }

    return this.signedIn;
  }
}
