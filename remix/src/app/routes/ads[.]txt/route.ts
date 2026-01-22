import configuration from "@dictionary/application/configuration";
import { redirect } from "react-router";

export const loader = (): Promise<Response> =>
  redirect(configuration.ezoic.adsTxt);
