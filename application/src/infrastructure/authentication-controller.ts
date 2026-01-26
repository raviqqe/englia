import type { AuthenticationProvider } from "@dictionary/domain";

export interface AuthenticationController {
  deleteAccount(): Promise<void>;
  getUserId(): string | null;
  isSignedIn(): Promise<boolean>;
  signIn(provider: AuthenticationProvider): Promise<void>;
  signOut(): Promise<void>;
}
