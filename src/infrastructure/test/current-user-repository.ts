import { type Mocked, vi } from "vitest";
import { type ICurrentUserRepository } from "../current-user-repository.js";
import { user } from "@/domain/test/index.js";

export const currentUserRepository: Mocked<ICurrentUserRepository> = {
  find: vi.fn(async () => user),
};
