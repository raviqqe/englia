import type { JSX } from "react";
import { ToastBar, type Toast as ToastValue, toast } from "react-hot-toast";
import { CloseIcon } from "../icons/CloseIcon.js";
import styles from "./Toast.module.css";

interface Props {
  toast: ToastValue;
}

export const Toast = ({ toast: value }: Props): JSX.Element => (
  <ToastBar
    style={{
      background: "var(--primary-surface-color)",
      border: "var(--border)",
      boxShadow: "var(--box-shadow)",
      color: "var(--primary-text-color)",
    }}
    toast={value}
  >
    {({ icon, message }) => (
      <>
        {icon}
        {message}
        {value.type !== "loading" && (
          <button
            className={styles.button}
            onClick={() => toast.dismiss(value.id)}
            type="button"
          >
            <CloseIcon />
          </button>
        )}
      </>
    )}
  </ToastBar>
);
