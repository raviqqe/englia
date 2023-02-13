import { IAuthenticationController } from "@/infrastructure";
import { ICurrentUserRepository } from "@/infrastructure/current-user-repository";
import { IPurchaseController } from "@/infrastructure/purchase-controller";

export class SubscriptionAvailabilityChecker {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly currentUserRepository: ICurrentUserRepository,
    private readonly purchaseController: IPurchaseController
  ) {}

  public async check(): Promise<boolean> {
    return true;
    return (
      (await this.authenticationController.isSignedIn()) &&
      !(await this.currentUserRepository.get()).subscribed &&
      (await this.purchaseController.isAvailable()) &&
      !(await this.purchaseController.isSubscriptionPurchased())
    );
  }
}
