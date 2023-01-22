"use client";

import { Input } from "@/components/Input";
import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "react-use";

const delay = 100;

export default () => {
  const path = usePathname();
  const [word, setWord] = useState<string | null>(null);
  const router = useRouter();

  useDebounce(
    () => {
      if (word !== null) {
        router.push(word);
      }
    },
    delay,
    [word]
  );

  return (
    <Input value={word ?? last(path?.split("/")) ?? ""} onChange={setWord} />
  );
};
