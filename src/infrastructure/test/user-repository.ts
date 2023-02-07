import { ICurrentUserRepository } from "../current-user-repository";
import { vi } from "vitest";

export const currentUserRepository: ICurrentUserRepository = {
  get: vi.fn(async () => ({ subscribed: false })),
};
