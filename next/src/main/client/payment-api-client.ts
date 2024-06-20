import { firebaseAuth } from "./firebase-auth.js";
import { PaymentApiClient } from "@/infrastructure/payment-api-client.js";

export const paymentApiClient = new PaymentApiClient(firebaseAuth);
