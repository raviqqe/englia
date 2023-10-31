"use client";

import { useRouter } from "next/navigation.js";
import { CloseIconButton } from "@/app/components/CloseIconButton.jsx";

export const CloseButton = (): JSX.Element => {
  const router = useRouter();

  return <CloseIconButton onClick={() => router.back()} />;
};
