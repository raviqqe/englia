import type { JSX } from "react";
import { Message } from "./Message.js";

export const NoWordListMessage = (): JSX.Element => (
  <Message>You have no word list yet.</Message>
);
