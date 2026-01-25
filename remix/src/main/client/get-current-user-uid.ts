import { firebaseAuth } from "./firebase-auth.js";

export const getCurrentUserUid = (): string | null =>
  firebaseAuth.currentUser?.uid ?? null;

export const getCurrentUserUidOrThrow = (): string => {
  const uid = getCurrentUserUid();

  if (!uid) {
    throw new Error("User not authenticated");
  }

  return uid;
};
