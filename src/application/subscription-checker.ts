import { IAuthenticationController } from "@/infrastructure/index.js";
import { ICurrentUserRepository } from "@/infrastructure/current-user-repository.js";

export class SubscriptionChecker {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly currentUserRepository: ICurrentUserRepository
  ) {}

  public async check(): Promise<boolean> {
    return (
      (await this.authenticationController.isSignedIn()) &&
      (await this.currentUserRepository.find()).subscribed
    );
  }
}
