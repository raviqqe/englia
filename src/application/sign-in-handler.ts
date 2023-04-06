import {
  AuthenticationController,
  AuthenticationProvider,
} from "@/infrastructure";

export class SignInHandler {
  constructor(
    private readonly authenticationController: AuthenticationController
  ) {}

  public async handle(provider: AuthenticationProvider): Promise<void> {
    return;
  }
}
