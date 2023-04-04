import Image from "next/image";
import Link from "next/link";
import configuration from "@/configuration.json";
import styles from "./MicrosoftStoreBadge.module.scss";

export const MicrosoftStoreBadge = (): JSX.Element => (
  <Link
    className={styles.container}
    href={configuration.applicationLinks.windows}
  >
    <Image
      alt="Get it on Microsoft Store"
      height={60}
      src="/microsoft-store.png"
      width={170}
    />
  </Link>
);
