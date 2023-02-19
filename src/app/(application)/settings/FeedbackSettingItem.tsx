import { SettingItem } from "./SettingItem";
import { ExternalLink } from "@/app/components";
import configuration from "@/configuration.json";

export const FeedbackSettingItem = (): JSX.Element => (
  <SettingItem
    description="We are still young. Give us feedback! 🥺"
    title="Feedback"
  >
    <ExternalLink href={configuration.feedbackUrl}>Go to Form</ExternalLink>
  </SettingItem>
);
