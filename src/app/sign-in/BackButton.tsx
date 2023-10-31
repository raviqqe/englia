"use client";

import { useRouter } from "next/navigation.js";
import { TbArrowBack } from "react-icons/tb";
import { IconButton } from "@/app/components/IconButton.jsx";

export const BackButton = (): JSX.Element => {
  const router = useRouter();

  return (
    <IconButton label="Go back" onClick={() => router.back()}>
      <TbArrowBack />
    </IconButton>
  );
};
