import configuration from "@dictionary/application/configuration";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> => {
  const url = new URL(request.url);

  url.host = configuration.firebase.proxyAuthDomain;

  return fetch(request);
};
