import { type Ref, type RefObject, useEffect, useRef, useState } from "react";
import { useIntersection } from "react-use";

export const useVisible = (
  threshold?: number,
): {
  ref: Ref<HTMLDivElement | null>;
  visible: boolean;
} => {
  const ref = useRef<HTMLDivElement | null>(null);
  const intersection = useIntersection(ref as RefObject<HTMLElement>, {
    threshold,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible((visible) => visible || !!intersection?.isIntersecting);
  }, [intersection?.isIntersecting]);

  return { ref, visible };
};
