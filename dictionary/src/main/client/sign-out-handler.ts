import { authenticationController } from "./authentication-controller.js";
import { cachedRepositories } from "./cache-repositories.js";
import { SignOutHandler } from "@/application/sign-out-handler.js";

export const signOutHandler = new SignOutHandler(
  authenticationController,
  cachedRepositories,
);
