import { type App } from "firebase-admin/app";
import {
  type CollectionReference,
  type Firestore,
  getFirestore,
  Timestamp,
} from "firebase-admin/firestore";
import { type SavedWord } from "@/domain/saved-word.js";
import { WordEventRepository } from "../word-event-repository.js";

interface WordEventDocument extends Omit<SavedWord, "time"> {
  time: Timestamp;
}

export class FirestoreWordEventRepository implements WordEventRepository {
  private readonly firestore: Firestore;

  constructor(app: App, private readonly collectionPath: string) {
    this.firestore = getFirestore(app);
  }

  public async list(): Promise<string[]> {
    return (await this.collection().select().orderBy("time").get()).docs.map(
      (doc) => doc.data().word
    );
  }

  public async create(word: string): Promise<void> {
    await this.collection().doc(word).set({
      time: Timestamp.now(),
      word,
    });
  }

  private collection(): CollectionReference<WordEventDocument> {
    return this.firestore.collection(
      this.collectionPath
    ) as CollectionReference<WordEventDocument>;
  }
}
