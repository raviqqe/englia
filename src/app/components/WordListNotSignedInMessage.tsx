import { Link } from "./Link";
import { Message } from "./Message";

export const WordListNotSignedInMessage = (): JSX.Element => (
  <Message>
    Word lists require an account. Go to{" "}
    <Link href="/profile">a profile page</Link> and sign in.
  </Message>
);
