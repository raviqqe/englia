import { type AuthenticationProvider } from "@/domain.js";
import {
  type CachedRepository,
  type AuthenticationController,
} from "@/infrastructure.js";

export class SignInHandler {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly caches: CachedRepository[],
  ) {}

  public async signIn(provider: AuthenticationProvider): Promise<void> {
    await Promise.all(this.caches.map((cache) => cache.clearCache()));

    await this.authenticationController.signIn(provider);
  }
}
