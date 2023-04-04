import Image from "next/image";
import Link from "next/link";
import configuration from "@/configuration.json";

export const GooglePlayStoreBadge = (): JSX.Element => (
  <Link href={configuration.applicationLinks.android}>
    <Image
      alt="Get it on Google Play"
      height={100}
      src="/google-store.png"
      width={260}
    />
  </Link>
);
