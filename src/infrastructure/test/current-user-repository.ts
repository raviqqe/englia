import { Mocked, vi } from "vitest";
import { ICurrentUserRepository } from "../current-user-repository.js";
import { user } from "@/domain/test.js";

export const currentUserRepository: Mocked<ICurrentUserRepository> = {
  find: vi.fn(async () => user),
};
