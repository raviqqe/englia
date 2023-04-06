import { type AuthenticationProvider } from "@/domain";

export interface AuthenticationController {
  signIn(provider: AuthenticationProvider): Promise<void>;
  signOut(): Promise<void>;
  deleteAccount(): Promise<void>;
  isSignedIn(): Promise<boolean>;
}
