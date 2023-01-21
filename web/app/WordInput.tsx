"use client";

import { Input } from "@/components/Input";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default () => {
  const [word, setWord] = useState("");
  const router = useRouter();

  return (
    <Input
      value={word}
      onChange={(word) => {
        setWord(word);
        router.push(`./${word}`);
      }}
    />
  );
};
