import { useNavigate } from "@remix-run/react";
import { type ReactNode } from "react";
import styles from "./Layout.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";

interface Props {
  basePath: string;
  children: ReactNode;
}

export const Layout = ({ basePath, children }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <main className={styles.container}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) => navigate([basePath, word].join("/"))}
      />
      {children}
    </main>
  );
};
