import { Link } from "./Link";
import { capitalizeText } from "@raviqqe/hidash/string";

interface Props {
  size: string;
  subject: string;
  limit: number;
  unit: string;
}

export const SignInPromptMessage = ({
  size,
  subject,
  limit,
  unit,
}: Props): JSX.Element => (
  <>
    {capitalizeText(size)} is limited to {limit} {unit} for a guest account.
    Sign in for infinite {subject} in{" "}
    <Link href="/profile">a profile page</Link>!
  </>
);
