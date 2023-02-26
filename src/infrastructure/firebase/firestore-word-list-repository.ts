import { FirebaseApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import {
  collection,
  CollectionReference,
  deleteDoc,
  doc,
  Firestore,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  setDoc,
  startAfter,
  updateDoc,
} from "firebase/firestore";
import { last } from "lodash";
import { IWordListRepository } from "../word-list-repository";
import { IWordList, IWordListInput, IWordListUpdate } from "@/domain";

interface IWordListWord {
  word: string;
}

const listBatchSize = 5;
const wordBatchSize = 10;

export class FirestoreWordListRepository implements IWordListRepository {
  private readonly auth: Auth;
  private readonly firestore: Firestore;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
    this.firestore = getFirestore(app);
  }

  public async *list(): AsyncIterable<IWordList[]> {
    const listQuery = query(
      this.collection(),
      orderBy("name"),
      limit(listBatchSize)
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield result.docs.map((snapshot) => {
        return { ...snapshot.data(), id: snapshot.id };
      });

      result = await getDocs(query(listQuery, startAfter(last(result.docs))));
    }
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
      limit(wordBatchSize)
    );
    let result = await getDocs(listQuery);

    while (result.docs.length > 0) {
      yield result.docs.map((snapshot) => {
        return snapshot.data().word;
      });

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
