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
    if (!(await this.authenticationController.isSignedIn())) {
      return false;
    }

    const user = await this.currentUserRepository.get();

    return (
      !user.subscribed &&
      (await this.purchaseController.isAvailable()) &&
      (!(await this.purchaseController.isSubscriptionPurchased()) ||
        (await this.purchaseController.isSubscriptionPurchasedByUser(user)))
    );
  }
}
