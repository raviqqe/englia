"use client";

import { useAsync } from "react-use";
import { useApplication } from "@/app/hooks/index";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  const application = useApplication();

  useAsync(
    async () => application?.searchHistorySaver.save(word),
    [application]
  );

  return null;
};
