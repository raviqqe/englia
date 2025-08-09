import { CloudflareBinder } from "@dictionary/application/infrastructure/edge";
import { validateWord } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { array, string } from "valibot";
import { type Route } from "../+types/_index.js";
import { queryRouteHeaders } from "~/app/utility.js";
import { browserOnlyRpcServer } from "~/main/edge/rpc-server.js";
import { similarWordLister } from "~/main/edge/similar-word-lister.js";

export const preferredRegion = "home";

const get = browserOnlyRpcServer.query(
  validateWord,
  valibot(array(string())),
  (word) => similarWordLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/similar-words",
  },
);

export type Get = typeof get;

export const loader = ({
  context,
  request,
}: Route.LoaderArgs): Promise<Response> =>
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
  new CloudflareBinder(context.cloudflare.env.kv).run(() => get(request));
