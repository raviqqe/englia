import { IUser } from "@/domain";

export interface ICurrentUserRepository {
  find(): Promise<IUser>;
}
