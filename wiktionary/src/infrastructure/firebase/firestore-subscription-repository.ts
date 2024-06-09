import { type App } from "firebase-admin/app";
import {
  type Firestore,
  getFirestore,
  Timestamp,
  type CollectionReference,
} from "firebase-admin/firestore";
import {
  type Subscription,
  type SubscriptionRepository,
  type SubscriptionInput,
  type SubscriptionUpdate,
} from "../subscription-repository.js";

const collectionPath = "subscriptions";

interface SubscriptionDocument extends Omit<Subscription, "time"> {
  time: Timestamp;
}

export class FirestoreSubscriptionRepository implements SubscriptionRepository {
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  private get collection(): CollectionReference<SubscriptionDocument> {
    return this.firestore.collection(
      collectionPath,
    ) as CollectionReference<SubscriptionDocument>;
  }

  public async create(input: SubscriptionInput): Promise<void> {
    await this.collection.doc(input.token).set({
      cancelled: false,
      time: Timestamp.now(),
      ...input,
    });
  }

  public async update(
    token: string,
    data: Partial<SubscriptionUpdate>,
  ): Promise<void> {
    await this.collection.doc(token).update(data);
  }

  public async findByToken(token: string): Promise<Subscription | null> {
    const document = (await this.collection.doc(token).get()).data();

    return document ? this.convertDocument(document) : null;
  }

  public async findByUserId(userId: string): Promise<Subscription | null> {
    const document = (
      await this.collection
        .where("userId", "==", userId)
        .orderBy("time", "desc")
        .limit(1)
        .get()
    ).docs[0]?.data();

    return document ? this.convertDocument(document) : null;
  }

  private convertDocument(subscription: SubscriptionDocument): Subscription {
    return { ...subscription, time: subscription.time.toDate() };
  }
}
