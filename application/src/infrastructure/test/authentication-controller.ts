import type { AuthenticationProvider } from "@dictionary/domain";
import { type Mocked, vi } from "vitest";
import type { AuthenticationController } from "../authentication-controller.js";

export const authenticationController: Mocked<AuthenticationController> = {
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async (): Promise<boolean> => false),
  signIn: vi.fn(async (_: AuthenticationProvider) => {}),
  signOut: vi.fn(async () => {}),
};
