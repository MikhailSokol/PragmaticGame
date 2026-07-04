import styles from "./styles.module.scss";

interface ButtonBase {
  onClick: () => void;
  title: string;
  disabled: boolean;
}

export const ButtonBase = ({ onClick, title, disabled }: ButtonBase) => {
  return (
    <button disabled={disabled} onClick={onClick} className={styles.button}>
      {title}
    </button>
  );
};
