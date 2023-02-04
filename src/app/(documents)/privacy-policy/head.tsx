import configuration from "@/configuration.json";

export default (): JSX.Element => (
  <title>{"Privacy Policy | " + configuration.name}</title>
);
