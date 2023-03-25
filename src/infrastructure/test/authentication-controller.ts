import { type Mocked, vi } from "vitest";
import {
  type AuthenticationProvider,
  type AuthenticationController,
} from "../authentication-controller";

export const authenticationController: Mocked<AuthenticationController> = {
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async () => false),
  signIn: vi.fn(async (_: AuthenticationProvider) => {}),
  signOut: vi.fn(async () => {}),
};
