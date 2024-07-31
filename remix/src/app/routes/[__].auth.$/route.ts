import configuration from "@dictionary/application/configuration";
import {
  type LoaderFunctionArgs,
  redirect,
  type TypedResponse,
} from "@remix-run/server-runtime";

export const loader = ({
  request,
}: LoaderFunctionArgs): TypedResponse<never> => {
  const url = new URL(request.url);

  url.host = configuration.firebase.proxyAuthDomain;

  return redirect(url.toString());
};
