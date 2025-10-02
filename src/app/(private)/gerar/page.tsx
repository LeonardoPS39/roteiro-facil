"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { generateRoadmap, saveRoadmap } from '@/lib/endpoints';
import type { RoadmapResponse } from '@/lib/types';
import { RoadmapView } from '@/components/roadmap/RoadmapView';
import { tokenStore } from '@/lib/token';

const schema = z.object({ theme: z.string().min(2, 'Informe um tema') });

type FormValues = z.infer<typeof schema>;

export default function GerarPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [resp, setResp] = useState<RoadmapResponse | null>(null);
  const [saving, setSaving] = useState(false);
  const { handleSubmit, control, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!tokenStore.get()) router.push('/login');
  }, [router]);

  const onSubmit = async (values: FormValues) => {
    setError(null); setOk(null); setResp(null);
    try {
      const r = await generateRoadmap(values);
      setResp(r);
    } catch (e: any) {
      const msg = e?.payload?.detail?.[0]?.msg || e?.payload?.message || 'Erro ao gerar';
      setError(msg);
    }
  };

  const onSave = async () => {
    if (!resp) return;
    const topic_title = prompt('Título para salvar o roteiro:');
    if (!topic_title) return;
    setSaving(true); setError(null); setOk(null);
    try {
      await saveRoadmap({ topic_title, plan_content: resp });
      setOk('Roteiro salvo com sucesso!');
    } catch (e: any) {
      const msg = e?.payload?.detail?.[0]?.msg || e?.payload?.message || 'Erro ao salvar';
      setError(msg);
    } finally { setSaving(false); }
  };

  return (
    <section>
      <h1>Gerar Roteiro</h1>
      <form onSubmit={handleSubmit(onSubmit)} aria-label="Formulário para gerar roteiro">
        <FormField control={control} name="theme" label="Tema" placeholder="Ex: Next.js" error={errors.theme?.message} />
        {error && <p role="alert" style={{ color: '#dc3545' }}>{error}</p>}
        {ok && <p role="status" style={{ color: '#198754' }}>{ok}</p>}
        <Button type="submit" loading={isSubmitting} aria-label="Gerar">Gerar</Button>
      </form>

      {resp && (
        <div style={{ marginTop: '1rem' }}>
          <h2>Pré-visualização</h2>
          <RoadmapView items={resp.roadmap} />
          <Button onClick={onSave} loading={saving} aria-label="Salvar roteiro">Salvar</Button>
        </div>
      )}
    </section>
  );
}
