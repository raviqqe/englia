"use client";

import { useRouter } from "next/navigation";
import { CancelButton as Button } from "@/app/components";

export const CloseButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()} />;
};
