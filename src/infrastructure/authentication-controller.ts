export type AuthenticationProvider = "google";

export interface IAuthenticationController {
  signIn(provider: AuthenticationProvider): Promise<void>;
  signOut(): Promise<void>;
  isSignedIn(): Promise<boolean>;
}
