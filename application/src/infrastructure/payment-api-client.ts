export interface PaymentApiClient {
  acknowledgeSubscription(token: string): Promise<void>;
  isPurchaseTokenUsed(token: string): Promise<boolean>;
  updateSubscriptionStatus(): Promise<void>;
  verifySubscription(token: string): Promise<boolean>;
}
