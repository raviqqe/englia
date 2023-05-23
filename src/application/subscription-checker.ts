import { type AuthenticationController } from "@/infrastructure";
import { type CurrentUserRepository } from "@/infrastructure/current-user-repository";

/* eslint-disable no-console */

export class SubscriptionChecker {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly currentUserRepository: CurrentUserRepository
  ) {}

  public async check(): Promise<boolean> {
    console.log({
      signedIn: await this.authenticationController.isSignedIn(),
      user: await this.currentUserRepository.find(),
    });
    return (
      (await this.authenticationController.isSignedIn()) &&
      (await this.currentUserRepository.find()).subscribed
    );
  }
}

/* eslint-enable */
