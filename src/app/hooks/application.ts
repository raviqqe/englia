import { useAsync } from "react-use";
import { AsyncState } from "react-use/lib/useAsyncFn";
import { IClientApplication, initializeClientApplication } from "@/index";

export const useApplication = (): AsyncState<IClientApplication> =>
  useAsync(() => initializeClientApplication(), []);
