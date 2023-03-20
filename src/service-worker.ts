import { precacheAndRoute } from "workbox-precaching";

// @ts-expect-error workbox
precacheAndRoute(self.__WB_MANIFEST);
