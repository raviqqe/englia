"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/app/components";

export const DoneButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()}>Done</Button>;
};
