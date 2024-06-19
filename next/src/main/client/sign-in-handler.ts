import { SignInHandler } from "@dictionary/application/application";
import { authenticationController } from "./authentication-controller.js";
import { cachedRepositories } from "./cache-repositories.js";

export const signInHandler = new SignInHandler(
  authenticationController,
  cachedRepositories,
);
