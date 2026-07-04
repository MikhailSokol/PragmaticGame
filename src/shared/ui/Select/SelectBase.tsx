import styles from "./styles.module.scss";

import cn from "classnames";
import { useEffect, useMemo, useRef, useState, KeyboardEvent } from "react";
import SvgChevron from "../Icons/SvgChevron";

interface Option {
  name: string;
  id: string;
}

interface Props {
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

export const SelectBase = ({ options, value, onChange, disabled }: Props) => {
  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(() => options.find((item) => item.id === value), [options, value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (nextValue: string) => {
    onChange?.(nextValue);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((prev) => !prev);
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={styles.select}>
      <button
        type="button"
        disabled={disabled}
        className={styles.select__btn}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
      >
        <span
          className={cn(styles.select__btn_value, { [styles.select__btn_placeholder]: !selected })}
        >
          {selected?.name}
        </span>
        <span
          className={cn(styles.select__btn_arrow, {
            [styles.select__btn_arrowOpen]: open,
          })}
        >
          <SvgChevron size={30} />
        </span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.dropdown__options}>
            {options.map((item) => (
              <button
                key={item.id}
                type="button"
                className={cn(styles.dropdown__options_item, {
                  [styles.dropdown__options_selected]: value === item.id,
                })}
                onClick={() => handleSelect(item.id)}
              >
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


