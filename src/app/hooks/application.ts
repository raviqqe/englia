import { initializeClientApplication } from "@/index";
import { useAsync } from "react-use";

export const useApplication = () =>
  useAsync(async () => initializeClientApplication(), []);
