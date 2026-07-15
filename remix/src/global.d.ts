declare module "react-router" {
  interface AppLoadContext {
    cloudflare: {
      ctx: ExecutionContext;
      env: Env;
    };
  }
}

export {};
