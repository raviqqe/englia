"use client";

import { useRouter } from "next/navigation.js";
import { CancelButton as Button } from "@/app/components/index.js";

export const CancelButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()} />;
};
