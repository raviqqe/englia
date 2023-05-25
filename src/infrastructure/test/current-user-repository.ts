import { type Mocked, vi } from "vitest";
import { type CurrentUserRepository } from "../current-user-repository.js";
import { user } from "@/domain/test.js";

export const currentUserRepository: Mocked<CurrentUserRepository> = {
  find: vi.fn(async () => user),
};
