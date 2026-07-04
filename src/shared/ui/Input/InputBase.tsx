import SvgGlass from "../Icons/SvgGlass";
import styles from "./styles.module.scss";

interface InputBase {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}

export const InputBase = ({ value, onChange, placeholder }: InputBase) => {
  return (
    <div className={styles.container}>
      <SvgGlass />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
};
