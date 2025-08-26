import { flatRoutes } from "@react-router/fs-routes";
import type { unstable_RSCRouteConfigEntry } from "react-router";

export default flatRoutes({
  ignoredRouteFiles: ["**/*.{css,map,scss,snap,test.ts{,x}}"],
}) as unknown as Promise<unstable_RSCRouteConfigEntry[]>;
