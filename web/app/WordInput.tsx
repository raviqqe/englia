"use client";

import { Input } from "@/components/Input";
import { last } from "lodash";
import { usePathname, useRouter } from "next/navigation";

export default () => {
  const router = useRouter();
  const path = usePathname();

  return (
    <Input
      value={last(path?.split("/")) ?? ""}
      onChange={(word) => router.push(`./${word}`)}
    />
  );
};
