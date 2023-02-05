import { Button } from "@/app/components";
import { useRouter } from "next/navigation";

// TODO
const cancelSubscriptionUrl = "https://google.com";

export const CancelSubscriptionButton = (): JSX.Element => {
  const router = useRouter();

  return (
    <Button onClick={() => router.push(cancelSubscriptionUrl)}>Cancel</Button>
  );
};
