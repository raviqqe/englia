import { Firestore } from "firebase-admin/firestore";

export class ValidWordLister {
  constructor(private readonly firestore: Firestore) {}

  public async list(): Promise<string[]> {
    return foo;
  }
}
