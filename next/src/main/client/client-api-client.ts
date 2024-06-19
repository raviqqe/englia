import { ClientApiClient } from "@/infrastructure/client-api-client.js";
import { firebaseAuth } from "./firebase-auth.js";

export const clientApiClient = new ClientApiClient(firebaseAuth);
