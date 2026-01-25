import { useEffect } from "react";

export const Ezoic = (): null => {
  useEffect(() => {
    const ezoic = window as { ezstandalone?: { cmd?: unknown[] } };
    ezoic.ezstandalone ||= {};
    ezoic.ezstandalone.cmd ||= [];

    const script = document.createElement("script");
    script.src = "//www.ezojs.com/ezoic/sa.min.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
};
