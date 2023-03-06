"use client";

import { ToastContainer } from "react-toastify";
import { useEffectOnce } from "react-use";
import { toast } from "../utilities/client";

const handleError = (event: ErrorEvent) => toast(event.message);
const handleUnhandledRejection = (event: PromiseRejectionEvent) =>
  toast((event.reason as Error).message);

export const Toaster = (): JSX.Element => {
  useEffectOnce(() => {
    addEventListener("error", handleError);
    addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      removeEventListener("error", handleError);
      removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  });

  return <ToastContainer position="bottom-right" />;
};
