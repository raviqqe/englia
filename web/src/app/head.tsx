import { Pwa } from "./Pwa";

export default (): JSX.Element => (
  <>
    <title>InfiniDict</title>
    <meta
      content="width=device-width,initial-scale=1,maximum-scale=1"
      name="viewport"
    />
    <meta
      content="English dictionary with infinite history"
      name="description"
    />
    <link href="/icon.svg" rel="icon" />
    <link href="/manifest.json" rel="manifest" />
    <script
      data-domain="dictionary.code2d.org"
      defer
      src="https://plausible.io/js/script.js"
    ></script>
    <Pwa />
  </>
);
