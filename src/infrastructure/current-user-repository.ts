import { type User } from "@/domain";

export interface CurrentUserRepository {
  find(): Promise<User>;
}
