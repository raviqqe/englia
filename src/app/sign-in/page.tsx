import styles from "./page.module.scss";"

export default (): JSX.Element => (
  <main className={styles.container}>
    <h1>Sign In</h1>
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
