import type { ReactNode, ButtonHTMLAttributes } from 'react';
import styles from './IconButton.module.css';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const IconButton = ({ children, ...props }: IconButtonProps) => {
  return (
    <button className={styles.button} type="button" {...props}>
      {children}
    </button>
  );
};
