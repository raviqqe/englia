"use client";

import { useRouter } from "next/navigation";
import { CloseIconButton } from "@/app/components.js";

export const CloseButton = (): JSX.Element => {
  const router = useRouter();

  return <CloseIconButton onClick={() => router.back()} />;
};
