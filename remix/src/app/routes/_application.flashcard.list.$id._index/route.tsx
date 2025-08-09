import { type JSX, useEffect } from "react";
import { useWordList } from "../_application.flashcard.list.$id/hooks/word-list.js";
import { Loading } from "~/app/components/Loading.js";

export default (): JSX.Element => {
  const { start } = useWordList();

  useEffect(() => {
    start?.();
  }, [start]);

  return <Loading />;
};
