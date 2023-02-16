export interface ISubscriptionInput {
  token: string;
  userId: string;
}

export interface ISubscriptionUpdate {
  cancelled: boolean;
}

export interface ISubscription extends ISubscriptionInput, ISubscriptionUpdate {
  time: Date;
}

export interface IPurchaseTokenRepository {
  create(input: ISubscriptionInput): Promise<void>;
  update(token: string, data: Partial<ISubscriptionUpdate>): Promise<void>;
  findByToken(token: string): Promise<ISubscription | null>;
  findByUserId(userId: string): Promise<ISubscription | null>;
}
