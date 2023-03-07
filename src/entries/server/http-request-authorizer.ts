import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer";
import { firebaseApp } from "./firebase-app";

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);
