import { PaymentApiClient } from "@dictionary/next-node";
import { firebaseAuth } from "./firebase-auth.js";

export const paymentApiClient = new PaymentApiClient(firebaseAuth);
