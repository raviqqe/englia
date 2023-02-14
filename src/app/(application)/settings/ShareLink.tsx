import { ButtonLink } from "@/app/components";

export const ShareLink = (): JSX.Element => {
  return (
    <ButtonLink
      onClick={() => window.navigator.share({ url: window.location.origin })}
    >
      Share
    </ButtonLink>
  );
};
