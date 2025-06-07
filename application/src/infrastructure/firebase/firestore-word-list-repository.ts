import {
  type WordList,
  type WordListInput,
  type WordListUpdate,
} from "@dictionary/domain";
import { compact, last } from "@raviqqe/loscore";
import { type FirebaseApp } from "firebase/app";
import { type Auth } from "firebase/auth";
import {
  collection,
  type CollectionReference,
  deleteDoc,
  doc,
  type DocumentSnapshot,
  type Firestore,
  getCount,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  setDoc,
  startAfter,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore/lite";
import { type WordListRepository } from "../word-list-repository.js";

interface WordListDocument {
  name: string;
  time?: Timestamp;
}

interface WordListWord {
  word: string;
}

export class FirestoreWordListRepository implements WordListRepository {
  private readonly firestore: Firestore;
  private readonly auth: Auth;
  private readonly listBatchSize: number;
  private readonly wordBatchSize: number;

  constructor(
    app: FirebaseApp,
    auth: Auth,
    listBatchSize: number,
    wordBatchSize: number,
  ) {
    this.firestore = getFirestore(app);
    this.auth = auth;
    this.listBatchSize = listBatchSize;
    this.wordBatchSize = wordBatchSize;
  }

  public async find(id: string): Promise<WordList | null> {
    return this.convertSnapshot(await getDoc(doc(this.collection(), id)));
  }

  public async *list(): AsyncIterable<WordList[]> {
    const listQuery = query(
      this.collection(),
      orderBy("time", "desc"),
      limit(this.listBatchSize),
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield [
        ...compact(
          result.docs.map((snapshot) => this.convertSnapshot(snapshot)),
        ),
      ];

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
    update: Partial<WordListUpdate>,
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
      limit(this.wordBatchSize),
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield result.docs.map((snapshot) => snapshot.data().word);

      result = await getDocs(query(listQuery, startAfter(last(result.docs))));
    }
  }

  public async listAllWords(id: string): Promise<string[]> {
    return (
      await getDocs(query(this.wordCollection(id), orderBy("word")))
    ).docs.map((snapshot) => snapshot.data().word);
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

  private convertSnapshot(
    snapshot: DocumentSnapshot<WordListDocument>,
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
      `${id}/words`,
    ) as CollectionReference<WordListWord>;
  }

  private collection(): CollectionReference<WordListDocument> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `users/${user.uid}/lists`,
    ) as CollectionReference<WordListDocument>;
  }
}
