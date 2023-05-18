import { Link } from "./Link.jsx";

interface Props {
  size: string;
  subject: string;
  limit: number;
  unit: string;
}

export const LimitMessage = ({
  size,
  subject,
  limit,
  unit,
}: Props): JSX.Element => (
  <>
    The {size} of {subject} is limited to {limit} {unit} for a guest account.
    Sign in for infinite {subject} in{" "}
    <Link href="/profile">a profile page</Link>!
  </>
);
