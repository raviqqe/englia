import { firebaseAuth } from "./firebase-auth.js";
import { ClientApiClient } from "@/infrastructure/client-api-client.js";

export const clientApiClient = new ClientApiClient(firebaseAuth);
