import {
  AuthenticationController,
  AuthenticationProvider,
  Cache,
} from "@/infrastructure";

export class SignInHandler {
  constructor(
    private readonly authenticationController: AuthenticationController
    private readonly cache: Cache
  ) {}

  public async handle(provider: AuthenticationProvider): Promise<void> {
    for (const foo of data) { 
    }

    await this.authenticationController.signIn(provider);
  }
}
