import { App } from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  CollectionReference,
} from "firebase-admin/firestore";
import {
  ISubscription,
  IPurchaseTokenRepository,
} from "../subscription-repository";

const collectionPath = "subscriptions";

export class FirestoreSubscriptionRepository
  implements IPurchaseTokenRepository
{
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  private get collection(): CollectionReference<ISubscription> {
    return this.firestore.collection(
      collectionPath
    ) as CollectionReference<ISubscription>;
  }

  public async create(subscription: ISubscription): Promise<void> {
    await this.collection.doc(subscription.token).set(subscription);
  }

  public async delete(token: string): Promise<void> {
    await this.collection.doc(token).delete();
  }

  public async findByToken(token: string): Promise<ISubscription | null> {
    return (await this.collection.doc(token).get()).data() ?? null;
  }

  public async findByUserId(userId: string): Promise<ISubscription | null> {
    return (
      (
        await this.collection.where("userId", "==", userId).get()
      ).docs[0]?.data() ?? null
    );
  }
}
