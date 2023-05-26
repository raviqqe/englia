"use client";

import { Toaster as HotToaster } from "react-hot-toast";
import { useEffectOnce } from "react-use";
import { Toast } from "./Toast.jsx";
import { toast } from "@/app/utilities/client.js";

const handleUnhandledRejection = (event: PromiseRejectionEvent) =>
  toast((event.reason as Error).message);

export const Toaster = (): JSX.Element => {
  useEffectOnce(() => {
    addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  });

  return (
    <HotToaster
      position="bottom-right"
      reverseOrder
      toastOptions={{ duration: 4000 }}
    >
      {(toast) => <Toast toast={toast} />}
    </HotToaster>
  );
};
