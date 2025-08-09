import { type User } from "@dictionary/domain";

export interface UserRepository {
  find(id: string): Promise<User>;
  update(id: string, data: Partial<User>): Promise<void>;
}
