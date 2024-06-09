import { type Mocked, vi } from "vitest";
import { type CurrentUserRepository } from "../current-user-repository.js";
import { user } from "@dictionary/domain/test";

export const currentUserRepository: Mocked<CurrentUserRepository> = {
  find: vi.fn(async () => user),
};
