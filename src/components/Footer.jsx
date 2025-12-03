import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import styles from "./Footer.module.css";

const Footer = ({ count, setCount }) => {
  return (
    <footer className={styles.footer}>
      <Typography variant="body1">Copyrights</Typography>
      <div>{count}</div>
      <Button onClick={() => setCount(count + 1)}>+</Button>
    </footer>
  );
};

export default Footer;
