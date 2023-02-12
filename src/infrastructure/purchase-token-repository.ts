export interface IPurchaseToken {
  token: string;
  userId: string;
}

export interface IPurchaseTokenRepository {
  create(token: string, userId: string): Promise<void>;
  find(token: string): Promise<void>;
}
