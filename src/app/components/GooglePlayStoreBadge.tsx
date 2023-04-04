import Image from "next/image";
import Link from "next/link";
import styles from "./MicrosoftStoreBadge.module.scss";
import configuration from "@/configuration.json";

export const GooglePlayStoreBadge = (): JSX.Element => (
  <Link
    className={styles.container}
    href={configuration.applicationLinks.android}
    target="_blank"
  >
    <Image
      alt="Get it on Google Play"
      height={50}
      src="/google-store.png"
      width={168}
    />
  </Link>
);
