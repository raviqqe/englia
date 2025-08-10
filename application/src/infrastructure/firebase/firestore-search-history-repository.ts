import type { SavedWord } from "@dictionary/domain";
import { last } from "@raviqqe/loscore";
import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import {
  type CollectionReference,
  collection,
  doc,
  type Firestore,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  runTransaction,
  setDoc,
  startAfter,
  Timestamp,
} from "firebase/firestore/lite";
import type { SearchHistoryRepository } from "../search-history-repository.js";

interface SavedWordDocument extends Omit<SavedWord, "time"> {
  time: Timestamp;
}

export class FirestoreSearchHistoryRepository
  implements SearchHistoryRepository
{
  private readonly firestore: Firestore;
  private readonly auth: Auth;
  private readonly batchSize: number;

  public constructor(app: FirebaseApp, auth: Auth, batchSize: number) {
    this.firestore = getFirestore(app);
    this.auth = auth;
    this.batchSize = batchSize;
  }

  public async *list(): AsyncIterable<SavedWord[]> {
    const listQuery = query(
      this.collection(),
      orderBy("time", "desc"),
      limit(this.batchSize),
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield result.docs.map((snapshot) => {
        const word = snapshot.data();

        return { ...word, time: word.time.toDate() };
      });

      result = await getDocs(query(listQuery, startAfter(last(result.docs))));
    }
  }

  public async create(word: string): Promise<void> {
    await setDoc(doc(this.collection(), word), {
      time: Timestamp.now(),
      word,
    });
  }

  public async delete(): Promise<void> {
    await runTransaction(this.firestore, async (transaction) => {
      for (const snapshot of (await getDocs(this.collection())).docs) {
        transaction.delete(snapshot.ref);
      }
    });
  }

  private collection(): CollectionReference<SavedWordDocument> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `/users/${user.uid}/words`,
    ) as CollectionReference<SavedWordDocument>;
  }
}
