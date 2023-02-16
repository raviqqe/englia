import { App } from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  Timestamp,
  CollectionReference,
} from "firebase-admin/firestore";
import {
  ISubscription,
  IPurchaseTokenRepository,
  ISubscriptionInput,
} from "../subscription-repository";

const collectionPath = "subscriptions";

interface ISubscriptionDocument extends Omit<ISubscription, "time"> {
  time: Timestamp;
}

export class FirestoreSubscriptionRepository
  implements IPurchaseTokenRepository
{
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  private get collection(): CollectionReference<ISubscriptionDocument> {
    return this.firestore.collection(
      collectionPath
    ) as CollectionReference<ISubscriptionDocument>;
  }

  public async create(input: ISubscriptionInput): Promise<void> {
    await this.collection.doc(input.token).set({
      cancelled: false,
      time: Timestamp.now(),
      ...input,
    });
  }

  public async update(
    token: string,
    data: Partial<ISubscription>
  ): Promise<void> {
    await this.collection.doc(token).update(data);
  }

  public async delete(token: string): Promise<void> {
    await this.collection.doc(token).delete();
  }

  public async findByToken(token: string): Promise<ISubscription | null> {
    const document = (await this.collection.doc(token).get()).data();

    return document ? this.convertDocument(document) : null;
  }

  public async findByUserId(userId: string): Promise<ISubscription | null> {
    const document = (
      await this.collection
        .where("userId", "==", userId)
        .orderBy("time", "desc")
        .limit(1)
        .get()
    ).docs[0]?.data();

    return document ? this.convertDocument(document) : null;
  }

  private convertDocument(subscription: ISubscriptionDocument): ISubscription {
    return { ...subscription, time: subscription.time.toDate() };
  }
}
