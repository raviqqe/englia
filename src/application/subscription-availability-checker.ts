import { type ICurrentUserRepository } from "@/infrastructure/current-user-repository.js";
import { type IAuthenticationController } from "@/infrastructure/index.js";
import { type IPurchaseController } from "@/infrastructure/purchase-controller.js";

export class SubscriptionAvailabilityChecker {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly currentUserRepository: ICurrentUserRepository,
    private readonly purchaseController: IPurchaseController
  ) {}

  public async check(): Promise<boolean> {
    return (
      (await this.authenticationController.isSignedIn()) &&
      !(await this.currentUserRepository.find()).subscribed &&
      (await this.purchaseController.isAvailable()) &&
      !(await this.purchaseController.isSubscriptionPurchased())
    );
  }
}
