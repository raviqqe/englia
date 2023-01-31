import { useAsync } from "react-use";
import { initializeClientApplication } from "@/index";

export const useApplication = () =>
  useAsync(() => initializeClientApplication(), []);
