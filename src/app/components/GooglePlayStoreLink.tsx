import configuration from "@/configuration.json";
import Link from "next/link";

export const GooglePlayStoreLink = (): JSX.Element => (
  <Link href={configuration.applicationLinks.android}>
    <img
      alt="Get it on Google Play"
      src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
    />
  </Link>
);
