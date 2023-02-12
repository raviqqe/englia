import { App } from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  CollectionReference,
} from "firebase-admin/firestore";
import {
  IPurchaseToken,
  IPurchaseTokenRepository,
} from "../purchase-token-repository";

const collectionPath = "purchaseTokens";

export class FirestorePurchaseTokenRepository
  implements IPurchaseTokenRepository
{
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  public async create(token: IPurchaseToken): Promise<void> {
    await this.collection.doc(token.token).set(token);
  }

  public async findByToken(token: string): Promise<IPurchaseToken | null> {
    return (await this.collection.doc(token).get()).data() ?? null;
  }

  public async findByUserId(userId: string): Promise<IPurchaseToken | null> {
    return (
      (
        await this.collection.where("userId", "==", userId).get()
      ).docs[0]?.data() ?? null
    );
  }

  private get collection(): CollectionReference<IPurchaseToken> {
    return this.firestore.collection(
      collectionPath
    ) as CollectionReference<IPurchaseToken>;
  }
}
