import { type IUser } from "@/domain/index";

export interface ICurrentUserRepository {
  find(): Promise<IUser>;
}
