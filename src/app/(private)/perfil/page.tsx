"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { deleteMe, updateMe } from '@/lib/endpoints';
import { tokenStore } from '@/lib/token';

const schema = z.object({
  first_name: z.string().optional().nullable(),
  last_name: z.string().optional().nullable(),
  age: z.coerce.number().int().positive().optional().nullable(),
});

type FormValues = z.infer<typeof schema>;

export default function PerfilPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const { handleSubmit, control, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!tokenStore.get()) router.push('/login');
  }, [router]);

  const onSubmit = async (values: FormValues) => {
    setError(null); setOk(null);
    try {
      await updateMe(values);
      setOk('Perfil atualizado!');
    } catch (e: any) {
      const msg = e?.payload?.detail?.[0]?.msg || e?.payload?.message || 'Erro ao atualizar';
      setError(msg);
    }
  };

  const onDelete = async () => {
    if (!confirm('Excluir conta? Esta ação é irreversível.')) return;
    try {
      await deleteMe();
      tokenStore.clear();
      router.push('/login');
    } catch (e: any) {
      alert(e?.payload?.message || 'Erro ao excluir conta');
    }
  };

  return (
    <section>
      <h1>Meu Perfil</h1>
      <form onSubmit={handleSubmit(onSubmit)} aria-label="Formulário de perfil">
        <FormField control={control} name="first_name" label="Nome" error={errors.first_name?.message as string} />
        <FormField control={control} name="last_name" label="Sobrenome" error={errors.last_name?.message as string} />
        <FormField control={control} name="age" label="Idade" type="number" error={errors.age?.message as string} />
        {error && <p role="alert" style={{ color: '#dc3545' }}>{error}</p>}
        {ok && <p role="status" style={{ color: '#198754' }}>{ok}</p>}
        <Button type="submit" loading={isSubmitting} aria-label="Salvar perfil">Salvar</Button>
      </form>
      <div style={{ marginTop: '1rem' }}>
        <Button variant="secondary" onClick={onDelete} aria-label="Excluir conta">Excluir conta</Button>
      </div>
    </section>
  );
}
