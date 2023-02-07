import { IAuthenticationController } from "../authentication-controller";
import { vi } from "vitest";

export const authenticationController: IAuthenticationController = {
  signIn: vi.fn(async () => {}),
  signOut: vi.fn(async () => {}),
  deleteAccount: vi.fn(async () => {}),
  isSignedIn: vi.fn(async () => false),
};
