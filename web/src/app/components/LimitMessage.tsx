import type { JSX } from "react";
import { Link } from "./Link.js";

interface Props {
  limit: number;
  size: string;
  subject: string;
  unit: string;
}

export const LimitMessage = ({
  limit,
  size,
  subject,
  unit,
}: Props): JSX.Element => (
  <>
    The {size} of {subject} is limited to {limit} {unit} for a guest account.
    Sign in for infinite {subject} in <Link to="/profile">a profile page</Link>!
  </>
);
