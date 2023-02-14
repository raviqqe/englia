"use client";

import { useState } from "react";
import { useEffectOnce, useLocation } from "react-use";
import { ButtonLink, ExternalLink } from "@/app/components";

export const ShareLink = (): JSX.Element | null => {
  const location = useLocation();
  const [shareable, setShareable] = useState(false);

  useEffectOnce(() => {
    setShareable(!!window.navigator.share);
  });

  return shareable ? (
    <ButtonLink
      onClick={() => window.navigator.share({ url: location.origin })}
    >
      Web App
    </ButtonLink>
  ) : (
    <ExternalLink href={location.origin ?? ""}>Web App</ExternalLink>
  );
};
