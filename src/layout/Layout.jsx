import styles from "./layout.module.css";
function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <h1>بوت کمپ بوتو استارت</h1>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>designed By Fereshte Saadati Nejad</p>
      </footer>
    </>
  );
}

export default Layout;
