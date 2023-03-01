import { useLocalStorage } from "react-use";

export const useDarkMode = (): [
  boolean | null,
  (on: boolean | null) => void
] => {
  const [darkMode, setDarkMode] = useLocalStorage<boolean | null>("dark-mode");

  return [darkMode ?? null, setDarkMode];
};
