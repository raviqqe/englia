"use client";

import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { IconButton } from "../components";

export const BackButton = (): JSX.Element => {
  const router = useRouter();

  return (
    <IconButton label="Go back" onClick={() => router.back()}>
      <FaArrowLeft />
    </IconButton>
  );
};
