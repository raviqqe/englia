import { type Mocked, vi } from "vitest";
import { type ICurrentUserRepository } from "../current-user-repository";
import { user } from "@/domain/test/index";

export const currentUserRepository: Mocked<ICurrentUserRepository> = {
  find: vi.fn(async () => user),
};
