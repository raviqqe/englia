import { type FirebaseApp } from "firebase/app";
import { type Auth, getAuth } from "firebase/auth";
import {
  collection,
  type CollectionReference,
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
} from "firebase/firestore";
import { last } from "lodash";
import { type ISearchHistoryRepository } from "../search-history-repository.js";
import { type ISavedWord } from "@/domain/saved-word.js";

interface ISavedWordDocument extends Omit<ISavedWord, "time"> {
  time: Timestamp;
}

export class FirestoreSearchHistoryRepository
  implements ISearchHistoryRepository
{
  private readonly auth: Auth;
  private readonly firestore: Firestore;

  constructor(app: FirebaseApp, private readonly batchSize: number) {
    this.auth = getAuth(app);
    this.firestore = getFirestore(app);
  }

  public async *list(): AsyncIterable<ISavedWord[]> {
    const listQuery = query(
      this.collection(),
      orderBy("time", "desc"),
      limit(this.batchSize)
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

  private collection(): CollectionReference<ISavedWordDocument> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `/users/${user.uid}/words`
    ) as CollectionReference<ISavedWordDocument>;
  }
}
