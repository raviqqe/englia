import { type Firestore } from "firebase-admin/firestore";

export class ValidWordLister {
  constructor(private readonly firestore: Firestore) {}

  public async list(): Promise<string[]> {
    return (
      await this.firestore.collection("definitionEvents").listDocuments()
    ).map((document) => document.id);
  }
}
