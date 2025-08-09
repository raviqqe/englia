import { user } from "@dictionary/domain/test";
import { type Mocked, vi } from "vitest";
import type { CurrentUserRepository } from "../current-user-repository.js";

export const currentUserRepository: Mocked<CurrentUserRepository> = {
  find: vi.fn(async () => user),
};
