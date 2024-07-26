import { useNavigate } from "@remix-run/react";
import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <main className={styles.container}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) => navigate(`/definition/${word}`)}
      />
      {children}
    </main>
  );
};
