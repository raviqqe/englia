"use client";

import { useRouter } from "next/navigation.js";
import { Button } from "@/app/components.js";

export const DoneButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()}>Done</Button>;
};
