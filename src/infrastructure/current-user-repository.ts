import { type User } from "@/domain.js";

export interface CurrentUserRepository {
  find(): Promise<User>;
}
