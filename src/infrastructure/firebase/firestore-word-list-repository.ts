import { type FirebaseApp } from "firebase/app";
import { type Auth } from "firebase/auth";
import {
  type DocumentSnapshot,
  collection,
  type CollectionReference,
  deleteDoc,
  doc,
  type Firestore,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  setDoc,
  startAfter,
  updateDoc,
  Timestamp,
  getCount,
  where,
} from "firebase/firestore/lite";
import { compact, last } from "lodash-unified";
import { type WordListRepository } from "../word-list-repository.js";
import {
  type WordList,
  type WordListInput,
  type WordListUpdate,
} from "@/domain.js";

interface WordListDocument {
  name: string;
  time?: Timestamp;
}

interface WordListWord {
  word: string;
}

export class FirestoreWordListRepository implements WordListRepository {
  private readonly firestore: Firestore;

  constructor(
    app: FirebaseApp,
    private readonly auth: Auth,
    private readonly listBatchSize: number,
    private readonly wordBatchSize: number
  ) {
    this.firestore = getFirestore(app);
  }

  public async find(id: string): Promise<WordList | null> {
    return this.convertSnapshot(await getDoc(doc(this.collection(), id)));
  }

  public async *list(): AsyncIterable<WordList[]> {
    const listQuery = query(
      this.collection(),
      orderBy("time", "desc"),
      limit(this.listBatchSize)
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield compact(
        result.docs.map((snapshot) => this.convertSnapshot(snapshot))
      );

      result = await getDocs(query(listQuery, startAfter(last(result.docs))));
    }
  }

  public async count(): Promise<number> {
    return (await getCount(query(this.collection()))).data().count;
  }

  public async create(input: WordListInput): Promise<string> {
    const id = window.crypto.randomUUID();

    await setDoc(doc(this.collection(), id), {
      ...input,
      time: Timestamp.fromDate(input.time),
    });

    return id;
  }

  public async update(
    id: string,
    update: Partial<WordListUpdate>
  ): Promise<void> {
    await updateDoc(doc(this.collection(), id), update);
  }

  public async delete(id: string): Promise<void> {
    await deleteDoc(doc(this.collection(), id));
  }

  public async *listWords(id: string): AsyncIterable<string[]> {
    const listQuery = query(
      this.wordCollection(id),
      orderBy("word"),
      limit(this.wordBatchSize)
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield result.docs.map((snapshot) => snapshot.data().word);

      result = await getDocs(query(listQuery, startAfter(last(result.docs))));
    }
  }

  public async countWords(id: string): Promise<number> {
    return (await getCount(query(this.wordCollection(id)))).data().count;
  }

  public async createWord(id: string, word: string): Promise<void> {
    await setDoc(doc(this.wordCollection(id), word), { word });
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await deleteDoc(doc(this.wordCollection(id), word));
  }

  public async containsWord(id: string, word: string): Promise<boolean> {
    return !(
      await getDocs(query(this.wordCollection(id), where("word", "==", word)))
    ).empty;
  }

  public async migrate(): Promise<void> {
    for (const snapshot of (await getDocs(query(this.collection()))).docs) {
      const data = snapshot.data();

      if (!data.time) {
        await updateDoc(doc(this.collection(), snapshot.id), {
          time: new Date(),
        });
      }
    }
  }

  private convertSnapshot(
    snapshot: DocumentSnapshot<WordListDocument>
  ): WordList | null {
    const data = snapshot.data();

    return snapshot.exists() && data
      ? {
          ...data,
          id: snapshot.id,
          time: data.time?.toDate() ?? new Date(),
        }
      : null;
  }

  private wordCollection(id: string): CollectionReference<WordListWord> {
    return collection(
      this.collection(),
      `${id}/words`
    ) as CollectionReference<WordListWord>;
  }

  private collection(): CollectionReference<WordListDocument> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `users/${user.uid}/lists`
    ) as CollectionReference<WordListDocument>;
  }
}
