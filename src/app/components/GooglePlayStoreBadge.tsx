import Image from "next/image";
import Link from "next/link";
import configuration from "@/configuration.json";
import styles from "./MicrosoftStoreBadge.module.scss";

export const GooglePlayStoreBadge = (): JSX.Element => (
  <Link
    className={styles.container}
    href={configuration.applicationLinks.android}
  >
    <Image
      alt="Get it on Google Play"
      height={60}
      src="/google-store.png"
      width={200}
    />
  </Link>
);
