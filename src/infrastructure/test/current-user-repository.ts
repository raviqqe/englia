import { type Mocked, vi } from "vitest";
import { type CurrentUserRepository } from "../current-user-repository";
import { user } from "@/domain/test";

export const currentUserRepository: Mocked<CurrentUserRepository> = {
  find: vi.fn(async () => user),
};
