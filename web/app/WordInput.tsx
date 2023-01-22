"use client";

import { Input } from "@/components/Input";
import { last } from "lodash";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default () => {
  const path = usePathname();
  const router = useRouter();
  const [word, setWord] = useState(last(path?.split("/")) ?? "");

  return (
    <div>
      <Input
        value={word}
        onChange={setWord}
        onSubmit={() => router.push(word)}
      />
      <Link href={word}>Search</Link>
    </div>
  );
};
