self.addEventListener("fetch", (event) =>
  // @ts-expect-error missng type
  event.respondWith(fetch(event.request))
);
