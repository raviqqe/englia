import { FirebaseApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import {
  collection,
  CollectionReference,
  doc,
  Firestore,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { DateTime } from "luxon";
import { ISearchHistoryRepository } from "../search-history-repository";

const listLimit = 1000;

interface IWord {
  time: Date;
  word: string;
}

export class FirestoreSearchHistoryRepository
  implements ISearchHistoryRepository
{
  private readonly auth: Auth;
  private readonly firestore: Firestore;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
    this.firestore = getFirestore(app);
  }

  public async create(word: string): Promise<void> {
    await setDoc(doc(this.collection(), word), {
      time: new Date(),
      word,
    });
  }

  public async list(date: Date): Promise<string[]> {
    const result = await getDocs(
      query(
        this.collection(),
        where(
          "time",
          ">=",
          DateTime.fromJSDate(date).toLocal().startOf("day").toJSDate()
        ),
        where(
          "time",
          "<",
          DateTime.fromJSDate(date).toLocal().endOf("day").toJSDate()
        ),
        orderBy("time", "desc"),
        limit(listLimit)
      )
    );

    return result.docs.map((snapshot) => snapshot.data().word);
  }

  private collection(): CollectionReference<IWord> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return collection(
      this.firestore,
      `version/1/users/${user.uid}/words`
    ) as CollectionReference<IWord>;
  }
}
