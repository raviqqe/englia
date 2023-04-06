import { AuthenticationController, ClearableCache } from "@/infrastructure";

export class SignOutHandler {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly caches: ClearableCache<unknown>[]
  ) {}

  public async signOut(): Promise<void> {
    await Promise.all(this.caches.map((cache) => cache.clear()));

    await this.authenticationController.signOut();
  }
}
