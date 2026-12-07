import { type JSX, useEffect } from "react";
import { Loading } from "~/app/components/Loading.js";
import { useWordList } from "../_application.flashcard.list.$id/hooks/word-list.js";

export default (): JSX.Element => {
  const { start } = useWordList();

  useEffect(() => {
    start?.();
  }, [start]);

  return <Loading />;
};
