"use client";

import styles from "./WiktionaryNotice.module.scss";
import { FaGoogle } from "react-icons/fa";
import { useApplication } from "../hooks/application";

export const GoogleSignIn = (): JSX.Element => {
  const application = useApplication();

  return (
    <button
      className={styles.container}
      onClick={() => application?.authenticationController.signIn()}
    >
      <FaGoogle />
      Sign in with Google
    </button>
  );
};
