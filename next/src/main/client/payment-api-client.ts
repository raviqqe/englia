import { firebaseAuth } from "./firebase-auth.js";
import { PaymentApiClient } from "@dictionary/next-node";

export const paymentApiClient = new PaymentApiClient(firebaseAuth);
