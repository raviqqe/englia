const { init } = import("@sentry/nextjs");

init({
  dsn: "https://579c529647e74e0caf89c54fb7b11859@o260574.ingest.sentry.io/4504559868116992",
  tracesSampleRate: 1,
});
