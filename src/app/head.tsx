import { ServiceWorker } from "./ServiceWorker";

export default (): JSX.Element => (
  <>
    <meta content="width=device-width,initial-scale=1" name="viewport" />
    <link href="/icon.svg" rel="icon" />
    <link href="/manifest.json" rel="manifest" />
    <ServiceWorker />
  </>
);
