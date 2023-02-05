import { IUser } from "@/domain";

export interface ICurrentUserRepository {
  get(): Promise<IUser>;
}
