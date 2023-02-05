import { Pwa } from "./Pwa";
import configuration from "@/configuration.json";

export default (): JSX.Element => (
  <>
    <title>{configuration.name}</title>
    <meta
      content="width=device-width,initial-scale=1,maximum-scale=1"
      name="viewport"
    />
    <meta
      content="Search, learn, and memorize English words."
      name="description"
    />
    <link href="/icon.svg" rel="icon" />
    <link href="/manifest.json" rel="manifest" />
    <Pwa />
  </>
);
