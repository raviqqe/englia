import { createTitle, mergeMeta } from "~/app/utility.js";
import { MetaFunction, Outlet } from "@remix-run/react";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Synonyms") }]);

export default (): JSX.Element => <Outlet />;
