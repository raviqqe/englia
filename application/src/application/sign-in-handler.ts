import type { AuthenticationProvider } from "@dictionary/domain";
import type {
  AuthenticationController,
  CachedRepository,
} from "~/infrastructure.js";

export class SignInHandler {
  private readonly authenticationController: AuthenticationController;
  private readonly caches: CachedRepository[];

  public constructor(
    authenticationController: AuthenticationController,
    caches: CachedRepository[],
  ) {
    this.authenticationController = authenticationController;
    this.caches = caches;
  }

  public async signIn(provider: AuthenticationProvider): Promise<void> {
    await Promise.all(this.caches.map((cache) => cache.clearCache()));

    await this.authenticationController.signIn(provider);
  }
}
