import {
  type AuthenticationController,
  type ClearableCache,
} from "@/infrastructure";

export class SignOutHandler {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly caches: ClearableCache<unknown>[]
  ) {}

  public async signOut(): Promise<void> {
    await this.authenticationController.signOut();

    await Promise.all(this.caches.map((cache) => cache.clear()));
  }
}
