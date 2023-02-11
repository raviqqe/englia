import { ServiceWorker } from "./ServiceWorker";

export default (): JSX.Element => (
  <>
    <link href="/manifest.json" rel="manifest" />
    <ServiceWorker />
  </>
);
