import { useEffect, useState } from "react";

export const useVisible = (element: Element | null): boolean => {
  const [visible, setVisible] = useState(false);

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
