import {
  type CachedRepository,
  type AuthenticationController,
} from "@/infrastructure.js";

export class SignOutHandler {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly caches: CachedRepository[],
  ) {}

  public async signOut(): Promise<void> {
    await this.authenticationController.signOut();

    await Promise.all(this.caches.map((cache) => cache.clearCache()));
  }
}
