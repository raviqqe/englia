"use client";

import { toast as toastify } from "react-toastify";

export const toast = (message: string): void => {
  toastify(message, {
    style: {
      background: "var(--card-background-color)",
      border: "var(--border)",
      boxShadow: "var(--box-shadow)",
      color: "var(--primary-text-color)",
    },
    toastId: message,
  });
};
