import { authenticationController } from "./authentication-controller.js";
import { cachedRepositories } from "./cache-repositories.js";
import { SignInHandler } from "@dictionary/application/application";

export const signInHandler = new SignInHandler(
  authenticationController,
  cachedRepositories,
);
