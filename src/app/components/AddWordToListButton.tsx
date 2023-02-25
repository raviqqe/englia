"use client";

import { useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa";
import { useEffectOnce } from "react-use";
import { CircleButton } from "./CircleButton";

interface IProps {
  word: string;
}

export const AddWordToListButton = ({ word }: IProps): JSX.Element => {
  const href = `/search/${word}/add`;
  const router = useRouter();

  useEffectOnce(() => {
    router.prefetch(href);
  });

  return (
    <CircleButton
      onClick={() => {
        // TODO
      }}
    >
      <FaPlus />
    </CircleButton>
  );
};
