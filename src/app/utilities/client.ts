"use client";

import { toast as hotToast } from "react-hot-toast";

export const toast = (message: string): void => {
  hotToast(message, {
    id: message,
    duration: 100 * 1000,
    style: {
      background: "var(--card-background-color)",
      border: "var(--border)",
      boxShadow: "var(--box-shadow)",
      color: "var(--primary-text-color)",
    },
  });
};
