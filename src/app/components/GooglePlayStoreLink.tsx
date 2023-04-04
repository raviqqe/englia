import configuration from "@/configuration.json";

export const GooglePlayStoreLink = (): JSX.Element => (
  <a href={configuration.applicationLinks.android}>
    <img
      alt="Get it on Google Play"
      src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
    />
  </a>
);
