import { type MetaFunction, Outlet } from "@remix-run/react";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Antonyms") }]);

export default (): JSX.Element => <Outlet />;
