export enum AuthenticationProvider {
  Apple = "apple",
  Google = "google",
  Microsoft = "microsoft",
}

export interface IAuthenticationController {
  signIn(provider: AuthenticationProvider): Promise<void>;
  signOut(): Promise<void>;
  deleteAccount(): Promise<void>;
  isSignedIn(): Promise<boolean>;
}
