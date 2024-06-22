import { type CurrentUserRepository } from "@/infrastructure/current-user-repository.js";
import { type PurchaseController } from "@/infrastructure/purchase-controller.js";
import { type AuthenticationController } from "@/infrastructure.js";

export class SubscriptionAvailabilityChecker {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly currentUserRepository: CurrentUserRepository,
    private readonly purchaseController: PurchaseController,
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
