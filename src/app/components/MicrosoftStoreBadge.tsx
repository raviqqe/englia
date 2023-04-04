import Image from "next/image";
import Link from "next/link";
import configuration from "@/configuration.json";

export const MicrosoftStoreBadge = (): JSX.Element => (
  <Link href={configuration.applicationLinks.windows}>
    <Image
      alt="Get it on Microsoft Store"
      height={60}
      src="/microsoft-store.png"
      width={170}
    />
  </Link>
);
