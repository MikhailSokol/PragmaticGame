import { AppRouter } from "./router/AppRouter";

import "./styles/global.scss";

import styles from "./styles/index.module.scss";

export const App = () => {
  return (
    <main className={styles.app_main}>
      <AppRouter />
    </main>
  );
};
