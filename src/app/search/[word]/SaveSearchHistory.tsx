"use client";

import { useAsync, useEffectOnce } from "react-use";
import { useLocalSearchHistory } from "@/app/hooks";
import { useApplicationInitialization } from "@/app/hooks/application";

interface IProps {
  word: string;
}

export const SaveSearchHistory = ({ word }: IProps): null => {
  const application = useApplicationInitialization();
  const history = useLocalSearchHistory();

  useEffectOnce(() => history.save(word));
  useAsync(async () => {
    if (application?.authenticationController.isSignedIn()) {
      await application.searchHistoryRepository.create(word);
    }
  }, [application]);

  return null;
};
