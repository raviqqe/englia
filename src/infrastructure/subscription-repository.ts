export interface ISubscriptionInput {
  token: string;
  userId: string;
}

export interface ISubscription extends ISubscriptionInput {
  cancelled: boolean;
  time: Date;
}

export interface IPurchaseTokenRepository {
  create(input: ISubscriptionInput): Promise<void>;
  update(token: string, data: Partial<ISubscription>): Promise<void>;
  findByToken(token: string): Promise<ISubscription | null>;
  findByUserId(userId: string): Promise<ISubscription | null>;
}
