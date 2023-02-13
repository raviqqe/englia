"use client";

import styles from "./page.module.scss";
import { Footer, Title } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { createTitle } from "@/app/utilities";
import { useEffect } from "react";
import { useRouter } from "next/router";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => {
  const { signedIn, reload } = useSettings();
  const router = useRouter();

  useEffect(() => {
    router.push("/settings");
  });

  return (
    <main className={styles.container}>
      <Title>Premium plan</Title>
      <div></div>
      <Footer className={styles.footer}>
        <LegalNotice />
        <WiktionaryNotice />
      </Footer>
    </main>
  );
};
