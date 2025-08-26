import {
  createTemporaryReferenceSet,
  decodeAction,
  decodeFormState,
  decodeReply,
  loadServerAction,
  renderToReadableStream,
} from "@vitejs/plugin-rsc/rsc";
// biome-ignore lint/style/useNamingConvention: External API
import { unstable_matchRSCServerRequest as matchRSCServerRequest } from "react-router";
import routes from "./routes.js";

const fetchServer = async (request: Request) =>
  matchRSCServerRequest({
    createTemporaryReferenceSet,
    decodeAction,
    decodeFormState,
    decodeReply,
    loadServerAction,
    request,
    routes: await routes,
    generateResponse: ({ headers, payload, statusCode }, options) =>
      new Response(renderToReadableStream(payload, options), {
        status: statusCode,
        headers,
      }),
  });

export default async function handler(request: Request) {
  // Import the generateHTML function from the client environment
  const ssr = await import.meta.viteRsc.loadModule<
    typeof import("./entry.ssr.js ")
  >("ssr", "index");

  return ssr.generateHTML(request, fetchServer);
}

if (import.meta.hot) {
  import.meta.hot.accept();
}
