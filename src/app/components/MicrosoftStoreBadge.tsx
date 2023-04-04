import Image from "next/image";
import Link from "next/link";
import configuration from "@/configuration.json";

export const MicrosoftStoreBadge = (): JSX.Element => (
  <Link href={configuration.applicationLinks.windows}>
    <Image
      alt="Get it on Microsoft Store"
      height={100}
      src="https://get.microsoft.com/images/en-us%20dark.svg"
      width={260}
    />
  </Link>
);
