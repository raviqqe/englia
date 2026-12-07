import type { unstable_RouterFetch as RouterFetch } from "react-router/dom";

export const reloadingFetch: RouterFetch = async (request) => {
  const response = await fetch(request);

  if (response.headers.get("cf-mitigated") !== "challenge") {
    return response;
  }

  // Firewall challenges can be solved only on document requests.
  window.location.reload();

  // Never settle so that no error boundary is rendered before the reload.
  return new Promise(() => {});
};
