import { authenticationController } from "./authentication-controller.js";
import { cachedRepositories } from "./cache-repositories.js";
import { SignInHandler } from "@/application/sign-in-handler.js";

export const signInHandler = new SignInHandler(
  authenticationController,
  cachedRepositories,
);
