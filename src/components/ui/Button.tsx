"use client";
import React from 'react';
import styles from './Button.module.css';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
  loading?: boolean;
};

export function Button({ variant = 'primary', loading, children, ...rest }: Props) {
  return (
    <button aria-busy={loading || undefined} className={`${styles.btn} ${styles[variant]}`} {...rest}>
      {loading ? 'Carregando...' : children}
    </button>
  );
}
