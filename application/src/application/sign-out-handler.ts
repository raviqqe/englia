import {
  type AuthenticationController,
  type CachedRepository,
} from "~/infrastructure.js";

export class SignOutHandler {
  private readonly authenticationController: AuthenticationController;
  private readonly caches: CachedRepository[];

  constructor(
    authenticationController: AuthenticationController,
    caches: CachedRepository[],
  ) {
    this.authenticationController = authenticationController;
    this.caches = caches;
  }

  public async signOut(): Promise<void> {
    await this.authenticationController.signOut();

    await Promise.all(this.caches.map((cache) => cache.clearCache()));
  }
}
