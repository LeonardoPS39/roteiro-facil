"use client";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { login } from '@/lib/endpoints';

const schema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Senha mínima de 6 caracteres'),
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { handleSubmit, control, formState: { errors, isSubmitting }, setError: setFieldError } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setError(null);
    try {
      await login(values);
      router.push('/gerar');
    } catch (e: any) {
      const detail = e?.payload?.detail as Array<{ loc?: (string|number)[]; msg: string }> | undefined;
      if (Array.isArray(detail)) {
        detail.forEach(d => {
          const field = d.loc?.[d.loc.length - 1];
          if (field === 'email' || field === 'password') {
            setFieldError(field as 'email' | 'password', { type: 'server', message: d.msg });
          }
        });
      }
      const msg = detail?.[0]?.msg || e?.payload?.message || 'Erro ao entrar';
      setError(msg);
    }
  };

  return (
    <section>
      <h1>Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} aria-label="Formulário de login">
        <FormField control={control} name="email" label="E-mail" type="email" error={errors.email?.message as string} />
        <FormField control={control} name="password" label="Senha" type="password" error={errors.password?.message as string} />
        {error && <p role="alert" style={{ color: '#dc3545' }}>{error}</p>}
        <Button type="submit" loading={isSubmitting} aria-label="Entrar">Entrar</Button>
      </form>
    </section>
  );
}
