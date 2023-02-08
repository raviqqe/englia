import * as domain from "@/domain";

export interface IUser extends domain.IUser {
  googlePlayPurchaseToken: string | null;
}

export interface IUserRepository {
  get(id: string): Promise<IUser>;
  set(id: string, data: IUser): Promise<void>;
}
