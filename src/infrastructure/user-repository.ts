import { IUser } from "@/domain";

export interface IUserRepository {
  get(id: string): Promise<IUser>;
  set(id: string, data: IUser): Promise<void>;
  isGooglePlayPurchaseTokenUsed(token: string): Promise<boolean>;
}
