import { headers } from "next/headers";
import configuration from "@/configuration.json";
import { textHttpClient } from "@/main/server/text-http-client";

const urls = ["/about", "/definition/apple", "/definition/apple.rsc"];

export const runtime = "edge";

export const GET = async (): Promise<Response> => {
  // Mark this endpoint as dynamic.
  headers();

  for (const url of urls) {
    await textHttpClient.get(
      new URL(url, `https://${configuration.domain}`).toString()
    );
  }

  return new Response(null, { status: 204 });
};
