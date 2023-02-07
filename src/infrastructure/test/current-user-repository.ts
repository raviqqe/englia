import { Mocked, vi } from "vitest";
import { ICurrentUserRepository } from "../current-user-repository";

export const currentUserRepository: Mocked<ICurrentUserRepository> = {
  get: vi.fn(async () => ({ subscribed: false })),
};
