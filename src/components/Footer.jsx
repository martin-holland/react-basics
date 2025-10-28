import styles from "./Footer.module.css";

const Footer = ({ count, setCount }) => {
  return (
    <footer className={styles.footer}>
      <p>Copyrights</p>
      <div>{count}</div>
      <button onClick={() => setCount(count + 1)}>+</button>
    </footer>
  );
};

export default Footer;
