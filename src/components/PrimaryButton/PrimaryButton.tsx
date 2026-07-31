import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./PrimaryButton.module.css";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function PrimaryButton({
  children,
  type = "button",
  ...buttonProps
}: PrimaryButtonProps) {
  return (
    <button className={styles.button} type={type} {...buttonProps}>
      {children}
    </button>
  );
}

