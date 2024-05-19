import { type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

export class ValidWordLister {
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  public async list(): Promise<string[]> {
    return (await this.firestore.collection("definitionEvents").listDocuments())
      .map(({ id }) => id)
      .filter((word) => word.toLowerCase() === word);
  }
}
