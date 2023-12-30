import { registerOTel } from "@vercel/otel";

export const register = (): void => registerOTel("dictionary");
