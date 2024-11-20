export interface Subscription extends SubscriptionInput, SubscriptionUpdate {
  time: Date;
}

export interface SubscriptionInput {
  token: string;
  userId: string;
}

export interface SubscriptionRepository {
  create(input: SubscriptionInput): Promise<void>;
  findByToken(token: string): Promise<Subscription | null>;
  findByUserId(userId: string): Promise<Subscription | null>;
  update(token: string, data: Partial<SubscriptionUpdate>): Promise<void>;
}

export interface SubscriptionUpdate {
  cancelled: boolean;
}
