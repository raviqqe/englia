export interface IPurchaseToken {
  token: string;
  userId: string;
}

export interface IPurchaseTokenRepository {
  create(token: IPurchaseToken): Promise<void>;
  findByToken(token: string): Promise<IPurchaseToken | null>;
  findByUserId(userId: string): Promise<IPurchaseToken | null>;
}
