import { toast as hotToast } from "react-hot-toast";

export const toast = (
  message: string,
  options: { permanent?: boolean } = {},
): void => {
  hotToast(message, {
    id: message,
    ...(options.permanent ? { duration: Number.POSITIVE_INFINITY } : {}),
  });
};
