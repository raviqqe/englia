"use client";

import { CancelButton as Button } from "@/app/components";
import { useRouter } from "next/navigation";

export const CancelButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()} />;
};
