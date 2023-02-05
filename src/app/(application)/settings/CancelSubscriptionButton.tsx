import { useRouter } from "next/navigation";
import styles from "./CancelSubscriptionButton.module.scss";
import { Button } from "@/app/components";

// TODO
const cancelSubscriptionUrl = "https://google.com";

export const CancelSubscriptionButton = (): JSX.Element => {
  const router = useRouter();

  return (
    <Button
      className={styles.button}
      onClick={() => router.push(cancelSubscriptionUrl)}
    >
      Cancel
    </Button>
  );
};
