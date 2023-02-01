export type AuthenticationProvider = "google";

export interface IAuthenticationController {
  signIn(provider: AuthenticationProvider): Promise<void>;
  signOut(): Promise<void>;
  deleteAccount(): Promise<void>;
  isSignedIn(): Promise<boolean>;
}
