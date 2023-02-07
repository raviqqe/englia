import { Mocked, vi } from "vitest";
import {
  AuthenticationProvider,
  IAuthenticationController,
} from "../authentication-controller";

export const authenticationController: Mocked<IAuthenticationController> = {
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async () => false),
  signIn: vi.fn(async (_: AuthenticationProvider) => {}),
  signOut: vi.fn(async () => {}),
};
