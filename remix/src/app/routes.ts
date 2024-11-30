import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";

export default [
  index("./routes/_index.tsx"),
  layout("./routes/_application/route.tsx", [
    ...prefix("definition", [
      layout("./routes/_application.definition/route.tsx", [
        index("./routes/_application.definition._index/route.tsx"),
        route(":word", "./routes/_application.definition.$word/route.tsx"),
      ]),
    ]),
  ]),
] satisfies RouteConfig;
