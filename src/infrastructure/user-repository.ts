import { type IUser } from "@/domain/index";

export interface IUserRepository {
  find(id: string): Promise<IUser>;
  update(id: string, data: Partial<IUser>): Promise<void>;
}
