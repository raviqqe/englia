import { firebaseAuth } from "./firebase-app";
import { InternalApiClient } from "@/infrastructure/internal-api-client";

export const internalApiClient = new InternalApiClient(firebaseAuth);
