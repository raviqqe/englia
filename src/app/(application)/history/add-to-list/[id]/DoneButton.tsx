"use client";

import { Button } from "@/app/components";
import { useRouter } from "next/navigation";

export const DoneButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()}>Done</Button>;
};
