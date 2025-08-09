import type { User } from "@dictionary/domain";

export interface CurrentUserRepository {
  find(): Promise<User>;
}
