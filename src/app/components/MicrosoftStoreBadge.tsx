import configuration from "@/configuration.json";
import Image from "next/image";
import Link from "next/link";

export const MicrosoftStoreBadge = (): JSX.Element => (
  <Link href={configuration.applicationLinks.windows}>
    <Image
      alt="Get it on Microsoft Store"
      src="https://get.microsoft.com/images/en%20dark.svg"
    />
  </Link>
);
