import { authenticationController } from "./authentication-controller.js";
import { SignInHandler } from "@/application/sign-in-handler.js";

// TODO Clear cached data in cached repositories as well as `signOutHandler`.
// We need to split cache containers from those repositories first to strip
// extra dependencies, such as Firestore.
export const signInHandler = new SignInHandler(authenticationController, []);
