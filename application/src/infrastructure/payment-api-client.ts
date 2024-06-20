export interface PaymentApiClient {
  isPurchaseTokenUsed(token: string): Promise<boolean>;
  verifySubscription(token: string): Promise<boolean>;
  acknowledgeSubscription(token: string): Promise<void>;
  updateSubscriptionStatus(): Promise<void>;
}
