import type { AuthenticationProvider } from "@dictionary/domain";
import type {
  AuthenticationController,
  CachedRepository,
} from "~/infrastructure.js";

export class SignInHandler {
  readonly #authenticationController: AuthenticationController;
  readonly #caches: CachedRepository[];

  constructor(
    authenticationController: AuthenticationController,
    caches: CachedRepository[],
  ) {
    this.#authenticationController = authenticationController;
    this.#caches = caches;
  }

  async signIn(provider: AuthenticationProvider): Promise<void> {
    await Promise.all(this.#caches.map((cache) => cache.clearCache()));

    await this.#authenticationController.signIn(provider);
  }
}
