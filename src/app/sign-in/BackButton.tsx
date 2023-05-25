"use client";

import { useRouter } from "next/navigation.js";
import { TbArrowBack } from "react-icons/tb/index.esm.js";
import { IconButton } from "@/app/components.js";

export const BackButton = (): JSX.Element => {
  const router = useRouter();

  return (
    <IconButton label="Go back" onClick={() => router.back()}>
      <TbArrowBack />
    </IconButton>
  );
};
