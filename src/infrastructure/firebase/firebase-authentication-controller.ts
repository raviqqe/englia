import { FirebaseError } from "firebase/app";
import {
  type Auth,
  deleteUser,
  GoogleAuthProvider,
  signInWithPopup,
  browserPopupRedirectResolver,
  OAuthProvider,
} from "firebase/auth";
import {
  type AuthenticationProvider,
  type IAuthenticationController,
} from "../authentication-controller";
import { sleep } from "@/domain";

const statusCheckDelay = 10;

export class FirebaseAuthenticationController
  implements IAuthenticationController
{
  private signedIn: boolean | null = null;

  constructor(private readonly auth: Auth) {
    this.auth.onAuthStateChanged((user) => {
      this.signedIn = !!user;
    });
  }

  public async signIn(providerType: AuthenticationProvider): Promise<void> {
    let provider = new OAuthProvider("apple.com");

    switch (providerType) {
      case AuthenticationProvider.Google:
        provider = new GoogleAuthProvider();
    }

    try {
      await signInWithPopup(
        this.auth,
        new GoogleAuthProvider(),
        browserPopupRedirectResolver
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

  public async isSignedIn(): Promise<boolean> {
    while (this.signedIn === null) {
      await sleep(statusCheckDelay);
    }

    return this.signedIn;
  }
}
