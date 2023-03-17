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
  startAt,
} from "firebase/firestore/lite";
import { compact, last, random } from "lodash-unified";
import { type IWordListRepository } from "../word-list-repository";
import {
  type IWordList,
  type IWordListInput,
  type IWordListUpdate,
} from "@/domain";

interface IWordListDocument {
  name: string;
  time?: Timestamp;
}

interface IWordListWord {
  word: string;
}

export class FirestoreWordListRepository implements IWordListRepository {
  private readonly firestore: Firestore;

  constructor(
    app: FirebaseApp,
    private readonly auth: Auth,
    private readonly listBatchSize: number,
    private readonly wordBatchSize: number
  ) {
    this.firestore = getFirestore(app);
  }

  public async find(id: string): Promise<IWordList | null> {
    return this.convertSnapshot(await getDoc(doc(this.collection(), id)));
  }

  public async *list(): AsyncIterable<IWordList[]> {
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

  public async create(input: IWordListInput): Promise<string> {
    const id = window.crypto.randomUUID();

    await setDoc(doc(this.collection(), id), {
      ...input,
      time: Timestamp.fromDate(input.time),
    });

    return id;
  }

  public async update(
    id: string,
    update: Partial<IWordListUpdate>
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

  public async sampleWord(id: string): Promise<string> {
    const count = await this.countWords(id);
    const [document] = (
      await getDocs(
        query(
          this.wordCollection(id),
          orderBy("word"),
          startAt(random(count)),
          limit(1)
        )
      )
    ).docs;

    if (!document) {
      throw new Error("No words in list");
    }

    return document.data().word;
  }

  public async countWords(id: string): Promise<number> {
    return (
      await getCount(query(this.wordCollection(id), orderBy("word")))
    ).data().count;
  }

  public async createWord(id: string, word: string): Promise<void> {
    await setDoc(doc(this.wordCollection(id), word), { word });
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await deleteDoc(doc(this.wordCollection(id), word));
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
    snapshot: DocumentSnapshot<IWordListDocument>
  ): IWordList | null {
    const data = snapshot.data();

    return snapshot.exists() && data
      ? {
          ...data,
          id: snapshot.id,
          time: data.time?.toDate() ?? new Date(),
        }
      : null;
  }

  private wordCollection(id: string): CollectionReference<IWordListWord> {
    return collection(
      this.collection(),
      `${id}/words`
    ) as CollectionReference<IWordListWord>;
  }

  private collection(): CollectionReference<IWordListDocument> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `users/${user.uid}/lists`
    ) as CollectionReference<IWordListDocument>;
  }
}
