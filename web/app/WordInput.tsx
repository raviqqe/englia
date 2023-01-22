"use client";

import { Input } from "@/components/Input";
import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "react-use";

const delay = 100;

export default () => {
  const path = usePathname();
  const originalWord = last(path?.split("/")) ?? "";
  const [word, setWord] = useState(originalWord);
  const router = useRouter();

  useDebounce(
    () => {
      if (word !== originalWord) {
        router.push(word);
      }
    },
    delay,
    [word]
  );

  return <Input value={word} onChange={setWord} />;
};
