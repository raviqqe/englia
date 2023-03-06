"use client";

import { toast as hotToast } from "react-hot-toast";

export const toast = (message: string): void => {
  hotToast(message, { id: message });
};
