import { type User } from "@/domain.js";

export interface UserRepository {
  find(id: string): Promise<User>;
  update(id: string, data: Partial<User>): Promise<void>;
}
