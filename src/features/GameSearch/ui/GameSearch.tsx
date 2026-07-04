import { InputBase } from "@shared/ui/Input";
import styles from "./styles.module.scss";
import { ButtonBase } from "@shared/ui/Button";

interface GameSearch {
  value: string;
  onChange: (v: string) => void;
  onClick: () => void;
}

export const GameSearch = ({ value, onClick, onChange }: GameSearch) => {
  return (
    <div className={styles.search}>
      <div className={styles.search__title}>Search</div>
      <div className={styles.search__wrapper}>
        <InputBase value={value} placeholder="Search" onChange={onChange} />
        <ButtonBase disabled={!value.length} onClick={onClick} title="Search" />
      </div>
    </div>
  );
};
