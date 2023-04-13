import { FaApple, FaGoogle, FaMicrosoft } from "react-icons/fa";
import { SignInButton } from "../(application)/profile/SignInButton";
import styles from "./page.module.scss";
import { AuthenticationProvider } from "@/domain";

export default (): JSX.Element => (
  <main className={styles.container}>
    <h1 className={styles.title}>Sign In</h1>
    <div className={styles.buttons}>
      <SignInButton
        icon={<FaGoogle />}
        name="Google"
        provider={AuthenticationProvider.Google}
      />
      <SignInButton
        icon={<FaMicrosoft />}
        name="Microsoft"
        provider={AuthenticationProvider.Microsoft}
      />
      <SignInButton
        icon={<FaApple />}
        name="Apple"
        provider={AuthenticationProvider.Apple}
      />
    </div>
  </main>
);
