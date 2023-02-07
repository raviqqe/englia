import { ICurrentUserRepository } from "../current-user-repository";
import { Mocked, vi } from "vitest";

export const currentUserRepository: Mocked<ICurrentUserRepository> = {
  get: vi.fn(async () => ({ subscribed: false })),
};
