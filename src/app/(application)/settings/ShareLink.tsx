"use client";

import { ButtonLink } from "@/app/components";
import { useState } from "react";
import { useEffectOnce } from "react-use";

export const ShareLink = (): JSX.Element | null => {
  const [shareable, setShareable] = useState(false);

  useEffectOnce(() => {
    setShareable(!!window.navigator.share);
  });

  return shareable ? (
    <ButtonLink
      onClick={() => window.navigator.share({ url: window.location.origin })}
    >
      Share
    </ButtonLink>
  ) : null;
};
