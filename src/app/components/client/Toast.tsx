import { toast, ToastBar, type Toast as ToastValue } from "react-hot-toast";
import { CloseIcon } from "../icons";
import styles from "./Toast.module.scss";

interface IProps {
  toast: ToastValue;
}

export const Toast = ({ toast: value }: IProps): JSX.Element => (
  <ToastBar
    style={{
      background: "var(--card-background-color)",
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
          >
            <CloseIcon />
          </button>
        )}
      </>
    )}
  </ToastBar>
);
