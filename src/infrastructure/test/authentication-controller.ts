import { type Mocked, vi } from "vitest";
import { type AuthenticationController } from "../authentication-controller";
import { type AuthenticationProvider } from "@/domain";

export const authenticationController: Mocked<AuthenticationController> = {
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async () => false),
  signIn: vi.fn(async (_: AuthenticationProvider) => {}),
  signOut: vi.fn(async () => {}),
};
