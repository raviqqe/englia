import { type Mocked, vi } from "vitest";
import {
  type AuthenticationProvider,
  type IAuthenticationController,
} from "../authentication-controller.js";

export const authenticationController: Mocked<IAuthenticationController> = {
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async () => false),
  signIn: vi.fn(async (_: AuthenticationProvider) => {}),
  signOut: vi.fn(async () => {}),
};
