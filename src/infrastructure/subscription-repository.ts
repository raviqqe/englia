export interface ISubscription {
  token: string;
  userId: string;
  cancelled: boolean;
}

export interface IPurchaseTokenRepository {
  create(subscription: ISubscription): Promise<void>;
  delete(token: string): Promise<void>;
  findByToken(token: string): Promise<ISubscription | null>;
  findByUserId(userId: string): Promise<ISubscription | null>;
}
