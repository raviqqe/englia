import { Mocked, vi } from "vitest";
import { ICurrentUserRepository } from "../current-user-repository";
import { user } from "@/domain/test";

export const currentUserRepository: Mocked<ICurrentUserRepository> = {
  get: vi.fn(async () => user),
};
