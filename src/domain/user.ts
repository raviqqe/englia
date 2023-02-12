export interface IUser {
  subscribed: boolean;
  // TODO Create a purchase token repository.
  googlePlayPurchaseToken: string | null;
}
