"use client";

import { Input } from "@/components/Input";
import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "react-use";

const delay = 100;

export default () => {
  const path = usePathname();
  const [word, setWord] = useState(last(path?.split("/")) ?? "");
  const router = useRouter();

  useDebounce(() => router.push(word), delay, [word]);

  return <Input value={word} onChange={setWord} />;
};
