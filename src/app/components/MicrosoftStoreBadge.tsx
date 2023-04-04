import Image from "next/image";
import Link from "next/link";
import styles from "./MicrosoftStoreBadge.module.scss";
import configuration from "@/configuration.json";

export const MicrosoftStoreBadge = (): JSX.Element => (
  <Link
    className={styles.container}
    href={configuration.applicationLinks.windows}
    target="_blank"
  >
    <Image
      alt="Get it on Microsoft Store"
      height={50}
      src="/microsoft-store.png"
      width={141}
    />
  </Link>
);
