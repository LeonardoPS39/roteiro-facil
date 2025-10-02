"use client";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { signup } from '@/lib/endpoints';

const schema = z.object({
  first_name: z.string().min(1, 'Nome é obrigatório'),
  last_name: z.string().min(1, 'Sobrenome é obrigatório'),
  age: z.coerce.number().int().min(1, 'Idade inválida'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Senha mínima de 6 caracteres'),
});

type FormValues = z.infer<typeof schema>;

export default function CadastroPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const { handleSubmit, control, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setError(null); setOk(null);
    try {
      await signup(values);
      setOk('Cadastro realizado! Redirecionando...');
      setTimeout(() => router.push('/login'), 800);
    } catch (e: any) {
      const msg = e?.payload?.detail?.[0]?.msg || e?.payload?.message || 'Erro ao cadastrar';
      setError(msg);
    }
  };

  return (
    <section>
      <h1>Cadastro</h1>
      <form onSubmit={handleSubmit(onSubmit)} aria-label="Formulário de cadastro">
        <FormField control={control} name="first_name" label="Nome" error={errors.first_name?.message} />
        <FormField control={control} name="last_name" label="Sobrenome" error={errors.last_name?.message} />
        <FormField control={control} name="age" label="Idade" type="number" error={errors.age?.message} />
        <FormField control={control} name="email" label="E-mail" type="email" error={errors.email?.message} />
        <FormField control={control} name="password" label="Senha" type="password" error={errors.password?.message} />
        {error && <p role="alert" style={{ color: '#dc3545' }}>{error}</p>}
        {ok && <p role="status" style={{ color: '#198754' }}>{ok}</p>}
        <Button type="submit" loading={isSubmitting} aria-label="Cadastrar">Cadastrar</Button>
      </form>
    </section>
  );
}
