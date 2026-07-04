import {SelectBase} from "@shared/ui/Select";
import styles from "./styles.module.scss";
import { useMemo } from "react";
import { DEFAUILT_ID } from "../model/constants";

interface GameFilter {
  value: string;
  onChange: (v: string) => void;
  types: string[];
}

export const GameFilter = ({ value, onChange, types }: GameFilter) => {
  const addDefOptions = useMemo(
    () =>
      [{ name: "All", id: DEFAUILT_ID }].concat(
        types.map((el) => {
          return { name: el, id: el };
        })
      ),
    [types]
  );

  return (
    <div className={styles.filters}>
      <span className={styles.filters_title}>Game Type</span>
      <SelectBase options={addDefOptions} onChange={onChange} value={value} />
    </div>
  );
};
