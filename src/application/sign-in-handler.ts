import { type AuthenticationProvider } from "@/domain";
import {
  type AuthenticationController,
  type ClearableCache,
} from "@/infrastructure";

export class SignInHandler {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly caches: ClearableCache<unknown>[]
  ) {}

  public async signIn(provider: AuthenticationProvider): Promise<void> {
    await Promise.all(this.caches.map((cache) => cache.clear()));

    await this.authenticationController.signIn(provider);
  }
}
