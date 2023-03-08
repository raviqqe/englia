import { InternalApiClient } from "@/infrastructure/internal-api-client";
import { firebaseApp } from "./firebase-app";

export const internalApiClient = new InternalApiClient(firebaseApp);
