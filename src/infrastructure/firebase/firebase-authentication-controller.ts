import { sleep } from "@raviqqe/hidash";
import {
  type Auth,
  deleteUser,
  GoogleAuthProvider,
  browserPopupRedirectResolver,
  OAuthProvider,
  type AuthProvider,
  signInWithRedirect,
} from "firebase/auth";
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

    await signInWithRedirect(this.auth, provider, browserPopupRedirectResolver);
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
