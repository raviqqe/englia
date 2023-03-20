self.addEventListener("fetch", (event) => {
  const _ = self.__WB_MANIFEST;

  if (event instanceof FetchEvent) {
    event.respondWith(fetch(event.request));
  }
});
