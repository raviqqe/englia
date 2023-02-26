"use client";

import { FaPlus } from "react-icons/fa";
import { useLinkClick } from "../hooks";
import { CircleButton } from "./CircleButton";

interface IProps {
  word: string;
}

export const AddToListButton = ({ word }: IProps): JSX.Element => {
  const onClick = useLinkClick(`/search/${word}/add`);

  return (
    <CircleButton onClick={onClick}>
      <FaPlus />
    </CircleButton>
  );
};
