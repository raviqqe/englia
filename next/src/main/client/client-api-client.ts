import { firebaseAuth } from "./firebase-auth.js";
import { ClientApiClient } from "@dictionary/application/infrastructure";

export const clientApiClient = new ClientApiClient(firebaseAuth);
