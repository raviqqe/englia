"use client";

import { type Ref, useEffect, useRef, useState } from "react";
import reactUse from "react-use";

const { useIntersection } = reactUse;

export const useVisible = (
  threshold?: number,
): {
  ref: Ref<never>;
  visible: boolean;
} => {
  const ref = useRef(null);
  const intersection = useIntersection(ref, { threshold });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible((visible) => visible || !!intersection?.isIntersecting);
  }, [intersection?.isIntersecting]);

  return { ref, visible };
};
