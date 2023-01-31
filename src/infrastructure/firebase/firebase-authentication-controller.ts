import { FirebaseApp } from "firebase/app";
import {
  Auth,
  getAuth,
  GoogleAuthProvider,
  signInWithRedirect,
} from "firebase/auth";
import {
  AuthenticationProvider,
  IAuthenticationController,
} from "../authentication-controller";
import { sleep } from "@/domain";

const statusCheckDelay = 10;

export class FirebaseAuthenticationController
  implements IAuthenticationController
{
  private readonly auth: Auth;
  private signedIn: boolean | null = null;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
    this.auth.onAuthStateChanged((user) => {
      this.signedIn = !!user;
    });
  }

  public async signIn(_provider: AuthenticationProvider): Promise<void> {
    await signInWithRedirect(this.auth, new GoogleAuthProvider());
  }

  public async signOut(): Promise<void> {
    await this.auth.signOut();

    while (this.signedIn) {
      await sleep(statusCheckDelay);
    }
  }

  public async isSignedIn(): Promise<boolean> {
    while (this.signedIn === null) {
      await sleep(statusCheckDelay);
    }

    return this.signedIn;
  }
}
