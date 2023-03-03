import { type IUser } from "@/domain/index.js";

export interface ICurrentUserRepository {
  find(): Promise<IUser>;
}
