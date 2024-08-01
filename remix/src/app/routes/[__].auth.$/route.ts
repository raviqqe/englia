import configuration from "@dictionary/application/configuration";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";

const headerKeys = ["content-type"];

export const loader = async ({
  request,
}: LoaderFunctionArgs): Promise<Response> => {
  const url = new URL(request.url);

  url.host = configuration.firebase.proxyAuthDomain;
  url.port = "";

  const response = await fetch(url);
  const headers = new Headers();

  for (const key of headerKeys) {
    const value = response.headers.get(key);

    if (value) {
      headers.set(key, value);
    }
  }

  return new Response(response.body, { headers });
};
