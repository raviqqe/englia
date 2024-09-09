import { type AuthenticationProvider } from "@dictionary/domain";
import {
  type AuthenticationController,
  type CachedRepository,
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
