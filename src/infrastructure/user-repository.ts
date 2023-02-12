import { IUser } from "@/domain";

export interface IUserRepository {
  get(id: string): Promise<IUser>;
  set(id: string, data: IUser): Promise<void>;
  // TODO Create a purchase token repository.
  isPurchaseTokenUsed(token: string): Promise<boolean>;
}
