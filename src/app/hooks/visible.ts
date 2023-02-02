import { MutableRefObject, useEffect, useState } from "react";

export const useVisible = (ref: MutableRefObject<Element | null>) => {
  const [visible, setVisible] = useState(false);
  const element = ref.current;

  useEffect(() => {
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!!entry?.isIntersecting)
    );

    observer.observe(element);

    return () => observer.unobserve(element);
  }, [element]);

  return visible;
};
