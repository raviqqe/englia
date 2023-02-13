import { App } from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  CollectionReference,
} from "firebase-admin/firestore";
import {
  ISubscription,
  IPurchaseTokenRepository,
  ISubscriptionInput,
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

  public async create(input: ISubscriptionInput): Promise<void> {
    await this.collection.doc(input.token).set({ cancelled: false, ...input });
  }

  public async update(
    token: string,
    data: Partial<ISubscription>
  ): Promise<void> {
    await this.collection.doc(token).update(data);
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
