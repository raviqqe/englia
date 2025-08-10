import type { SavedWord } from "@dictionary/domain";
import type { App } from "firebase-admin/app";
import {
  type CollectionReference,
  type Firestore,
  getFirestore,
  Timestamp,
} from "firebase-admin/firestore";
import type { WordEventRepository } from "../word-event-repository.js";

interface WordEventDocument extends Omit<SavedWord, "time"> {
  time: Timestamp;
}

export class FirestoreWordEventRepository implements WordEventRepository {
  private readonly firestore: Firestore;
  private readonly collectionPath: string;

  public constructor(app: App, collectionPath: string) {
    this.firestore = getFirestore(app);
    this.collectionPath = collectionPath;
  }

  public async list(): Promise<string[]> {
    return (await this.collection().orderBy("time", "desc").get()).docs.map(
      (document) => document.data().word,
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
      this.collectionPath,
    ) as CollectionReference<WordEventDocument>;
  }
}
