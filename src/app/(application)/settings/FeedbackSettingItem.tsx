import { SettingItem } from "./SettingItem";
import { Link } from "@/app/components";
import configuration from "@/configuration.json";

export const FeedbackSettingItem = (): JSX.Element => (
  <SettingItem
    description="We are still young. Give us feedback! 🥺"
    title="Feedback"
  >
    <Link href={configuration.feedbackUrl}>Go to Form</Link>
  </SettingItem>
);
