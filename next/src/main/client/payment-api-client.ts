import { PaymentApiClient } from "@dictionary/next-node";
import { firebaseAuth } from "./firebase-auth.js";
import configuration from "@dictionary/application/configuration";

export const paymentApiClient = new PaymentApiClient(
  firebaseAuth,
  configuration.domain.node,
);
