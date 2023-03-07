import { firebaseApp } from "./firebase-app";
import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer";

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);
