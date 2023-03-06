"use client";

import { toast as hotToast } from "react-hot-toast";
import styles from "./client.module.scss";

export const toast = (message: string): void => {
  hotToast(message, { className: styles.container });
};
