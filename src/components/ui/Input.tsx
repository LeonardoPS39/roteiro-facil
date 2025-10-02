"use client";
import React from 'react';
import styles from './Input.module.css';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, id, value, ...rest }: Props) {
  const inputId = id || rest.name || undefined;
  const normalizedValue = value ?? '';
  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input id={inputId} className={styles.input} {...rest} value={normalizedValue as any} />
      {error && <div className={styles.error} role="alert">{error}</div>}
    </div>
  );
}
