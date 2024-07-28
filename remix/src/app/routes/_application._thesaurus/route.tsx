import { Outlet, useLocation, useNavigate } from "@remix-run/react";
import styles from "./Layout.module.scss";
import { SearchBar } from "~/app/components/client/SearchBar.js";
import { buildAntonymUrl, buildSynonymUrl } from "~/app/utility.js";

export const Layout = (): JSX.Element => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <main className={styles.container}>
      <SearchBar
        className={styles.searchBar}
        onSubmit={(word) =>
          navigate(
            pathname.includes("synonym")
              ? buildSynonymUrl(word)
              : buildAntonymUrl(word),
          )
        }
      />
      <Outlet />
    </main>
  );
};
