import configuration from "@/configuration.json";
import Image from "next/image";
import Link from "next/link";

export const GooglePlayStoreBadge = (): JSX.Element => (
  <Link href={configuration.applicationLinks.android}>
    <Image
      alt="Get it on Google Play"
      src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
    />
  </Link>
);
