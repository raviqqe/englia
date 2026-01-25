import { useEffect, type JSX } from "react";

export const Ezoic = (): JSX.Element => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script); // Cleanup on unmount
    };
  }, []);

  return <div>My Component Content</div>;
};
