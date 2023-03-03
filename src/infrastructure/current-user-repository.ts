import { IUser } from "@/domain.js";

export interface ICurrentUserRepository {
  find(): Promise<IUser>;
}
