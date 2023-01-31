import {
  initializeClientApplication,
  initializeServerApplication,
} from "@/index";
import { useAsync } from "react-use";

export const useClientApplication = () =>
  useAsync(async () => initializeClientApplication(), []);

export const useServerApplication = () =>
  useAsync(async () => initializeServerApplication(), []);
