import { ReactNode, Suspense } from "react";
import Loading from "../(application)/flashcard/list/[id]/word/loading";

interface Props {
  children: ReactNode;
}

export const PageSuspense = ({ children }: Props): JSX.Element => (
  <Suspense fallback={<Loading />}>{children}</Suspense>
);
