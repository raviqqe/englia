import { useAsync } from "react-use";
import { useWordList } from "../_application.flashcard.list.$id/hooks/word-list.js";
import { Loading } from "~/app/components/Loading.js";

export default (): JSX.Element => {
  const { start } = useWordList();

  useAsync(async () => {
    await start?.();
  }, [start]);

  return <Loading />;
};
