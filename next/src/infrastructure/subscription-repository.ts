export interface SubscriptionInput {
  token: string;
  userId: string;
}

export interface SubscriptionUpdate {
  cancelled: boolean;
}

export interface Subscription extends SubscriptionInput, SubscriptionUpdate {
  time: Date;
}

export interface SubscriptionRepository {
  create(input: SubscriptionInput): Promise<void>;
  update(token: string, data: Partial<SubscriptionUpdate>): Promise<void>;
  findByToken(token: string): Promise<Subscription | null>;
  findByUserId(userId: string): Promise<Subscription | null>;
}
