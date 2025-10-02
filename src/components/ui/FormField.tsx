"use client";
import React from 'react';
import { Controller, Control } from 'react-hook-form';
import { Input } from './Input';

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  error?: string;
};

export function FormField({ control, name, label, type = 'text', placeholder, error }: Props) {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={'' as any}
      render={({ field }) => (
        <Input {...field} label={label} type={type} placeholder={placeholder} error={error} />
      )}
    />
  );
}
