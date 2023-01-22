"use client";

import { Input } from "@/components/Input";
import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default () => {
  const path = usePathname();
  const router = useRouter();
  const [word, setWord] = useState(last(path?.split("/")) ?? "");

  useEffect(() => {
    router.prefetch(word);
  }, [word]);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(word);
      }}
    >
      <Input value={word} onChange={setWord} />
      <button type="submit">Search</button>
    </form>
  );
};
