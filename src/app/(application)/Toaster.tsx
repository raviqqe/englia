"use client";

import { Toaster as HotToaster } from "react-hot-toast";

export const Toaster = (): JSX.Element => (
  <HotToaster position="bottom-right" reverseOrder={true} />
);
