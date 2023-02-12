import { join } from "path";
import { App } from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  DocumentReference,
} from "firebase-admin/firestore";
import { IPurchaseTokenRepository } from "../purchase-token-repository";

const collectionPath = "purchaseTokens";

export class FirestorePurchaseTokenRepository
  implements IPurchaseTokenRepository
{
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  public async create(token: string, userId: string): Promise<void> {
    await this.getDocument(token).set(data);
  }

  public async find(token: string): Promise<IPurchaseToken> {
    return {
      googlePlayPurchaseToken: null,
      subscribed: false,
      ...(await this.getDocument(id).get()).data(),
    };
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return (
      (
        await this.firestore
          .collection(collectionPath)
          .where("googlePlayPurchaseToken", "==", token)
          .get()
      ).docs.length > 0
    );
  }

  private getDocument(id: string): DocumentReference {
    return this.firestore.doc(join(collectionPath, id));
  }
}
