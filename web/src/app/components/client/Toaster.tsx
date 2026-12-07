import { type JSX, useEffect } from "react";
import { Toaster as HotToaster } from "react-hot-toast";
import { toast } from "~/app/utility/client.js";
import { Toast } from "./Toast.js";

const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
  const reason = event.reason as unknown;

  if (reason instanceof Error && reason.name !== "AbortError") {
    toast(reason.message);
  }
};

export const Toaster = (): JSX.Element => {
  useEffect(() => {
    addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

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
