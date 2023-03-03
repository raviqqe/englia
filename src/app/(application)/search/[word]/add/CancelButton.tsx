"use client";

import { useRouter } from "next/navigation";
import { CancelButton as Button } from "@/app/components.js";

export const CancelButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()} />;
};
