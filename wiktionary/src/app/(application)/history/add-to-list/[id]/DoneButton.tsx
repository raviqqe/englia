"use client";

import { useRouter } from "next/navigation.js";
import { Button } from "@/app/components/Button.jsx";

export const DoneButton = (): JSX.Element => {
  const router = useRouter();

  return <Button onClick={() => router.back()}>Done</Button>;
};
