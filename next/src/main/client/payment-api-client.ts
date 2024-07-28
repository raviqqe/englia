import * as configuration from "@dictionary/application/configuration";
import { PaymentApiClient } from "@dictionary/next-node";
import { firebaseAuth } from "./firebase-auth.js";

export const paymentApiClient = new PaymentApiClient(
  firebaseAuth,
  `https://${configuration.domain.node}`,
);
