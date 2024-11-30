import { flatRoutes } from "@remix-run/fs-routes";

export default flatRoutes({
  ignoredRouteFiles: ["**/*.{css,map,scss,snap,test.ts{,x}}"],
});
