import {
  AuthenticationController,
  AuthenticationProvider,
  Cache,
} from "@/infrastructure";

export class SignInHandler {
  constructor(
    private readonly authenticationController: AuthenticationController
    private readonly caches: Clear able Cache[[]
  ) {}

  public async handle(provider: AuthenticationProvider): Promise<void> {
    for (const repository of this.userDataRepositories) { 
    }

    await this.authenticationController.signIn(provider);
  }
}
