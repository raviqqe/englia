import { type FirebaseApp, FirebaseError } from "firebase/app";
import { type Auth } from "firebase/auth";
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

  private constructor(
    private readonly auth: Auth,
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    private readonly library: typeof import("firebase/auth")
  ) {
    this.auth.onAuthStateChanged((user) => {
      this.signedIn = !!user;
    });
  }

  public static async build(
    app: FirebaseApp
  ): Promise<IAuthenticationController> {
    const library = await import("firebase/auth");

    return new FirebaseAuthenticationController(library.getAuth(app), library);
  }

  public async signIn(_provider: AuthenticationProvider): Promise<void> {
    try {
      await this.library.signInWithPopup(
        this.auth,
        new this.library.GoogleAuthProvider()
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
      await this.library.deleteUser(user);
    }
  }

  public async isSignedIn(): Promise<boolean> {
    while (this.signedIn === null) {
      await sleep(statusCheckDelay);
    }

    return this.signedIn;
  }
}
