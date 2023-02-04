import configuration from "@/configuration.json";

export default (): JSX.Element => (
  <title>{"Terms of Use | " + configuration.name}</title>
);
