import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1>Developer Profiles</h1>
      <p>Meet our talented developers</p>
    </header>
  );
}

export default Header;