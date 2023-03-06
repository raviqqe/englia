import { type FirebaseApp } from "firebase/app";
import { type Auth, getAuth } from "firebase/auth";
import {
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
  getCountFromServer,
} from "firebase/firestore";
import { last } from "lodash";
import { type IWordListRepository } from "../word-list-repository";
import {
  type IWordList,
  type IWordListInput,
  type IWordListUpdate,
} from "@/domain";

interface IWordListWord {
  word: string;
}

export class FirestoreWordListRepository implements IWordListRepository {
  private readonly auth: Auth;
  private readonly firestore: Firestore;

  constructor(
    app: FirebaseApp,
    private readonly listBatchSize: number,
    private readonly wordBatchSize: number
  ) {
    this.auth = getAuth(app);
    this.firestore = getFirestore(app);
  }

  public async find(id: string): Promise<IWordList | null> {
    const document = await getDoc(doc(this.collection(), id));

    return document.exists() ? { ...document.data(), id: document.id } : null;
  }

  public async *list(): AsyncIterable<IWordList[]> {
    const listQuery = query(
      this.collection(),
      orderBy("name"),
      limit(this.listBatchSize)
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield result.docs.map((snapshot) => ({
        ...snapshot.data(),
        id: snapshot.id,
      }));

      result = await getDocs(query(listQuery, startAfter(last(result.docs))));
    }
  }

  public async count(): Promise<number> {
    return (await getCountFromServer(query(this.collection()))).data().count;
  }

  public async create(input: IWordListInput): Promise<string> {
    const id = window.crypto.randomUUID();

    await setDoc(doc(this.collection(), id), input);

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

  public async createWord(id: string, word: string): Promise<void> {
    await setDoc(doc(this.wordCollection(id), word), { word });
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await deleteDoc(doc(this.wordCollection(id), word));
  }

  private wordCollection(id: string): CollectionReference<IWordListWord> {
    return collection(
      this.collection(),
      `${id}/words`
    ) as CollectionReference<IWordListWord>;
  }

  private collection(): CollectionReference<IWordListInput> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `users/${user.uid}/lists`
    ) as CollectionReference<IWordListInput>;
  }
}
