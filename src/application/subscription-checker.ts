import { type ICurrentUserRepository } from "@/infrastructure/current-user-repository";
import { type IAuthenticationController } from "@/infrastructure/index";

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
