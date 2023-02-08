import * as domain from "@/domain";

interface IUser extends Partial<domain.IUser> {
  subscriptionToken?: string;
}

export interface IUserRepository {
  get(id: string): Promise<IUser>;
  set(id: string, data: IUser): Promise<void>;
}
