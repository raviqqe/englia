import {
  AuthenticationProvider,
  IAuthenticationController,
} from "../authentication-controller";
import { Mocked, vi } from "vitest";

export const authenticationController: Mocked<IAuthenticationController> = {
  signIn: vi.fn(async (_: AuthenticationProvider) => {}),
  signOut: vi.fn(async () => {}),
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async () => false),
};
