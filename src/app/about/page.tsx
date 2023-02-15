import styles from "./page.module.scss";
import configuration from "@/configuration.json";

export default (): JSX.Element => (
  <main className={styles.container}>
    <section>
      <div>
        <h1 className={styles.title}>{configuration.name}</h1>
        <p>Fast English dictionary for English learners</p>
      </div>
      <div></div>
    </section>
    <section>
      <h2>Features</h2>
      <ul>
        <li>Device sync</li>
        <li>Content</li>
      </ul>
    </section>
    <section>
      <h2>Premium plan</h2>
      <ul>
        <li>Infinite search history</li>
        <li>Richer word information</li>
      </ul>
    </section>
  </main>
);
