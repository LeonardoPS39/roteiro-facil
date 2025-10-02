"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteRoadmap, listRoadmaps } from '@/lib/endpoints';
import type { RoadmapSaved } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { tokenStore } from '@/lib/token';

export default function RoteirosPage() {
  const router = useRouter();
  const [items, setItems] = useState<RoadmapSaved[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!tokenStore.get()) {
      router.push('/login');
      return;
    }
    (async () => {
      try {
        const data = await listRoadmaps();
        setItems(Array.isArray(data) ? data : []);
      } catch (e: any) {
        const msg = e?.payload?.detail?.[0]?.msg || e?.payload?.message || 'Erro ao listar';
        setError(msg);
      } finally { setLoading(false); }
    })();
  }, [router]);

  const onDelete = async (id: string) => {
    if (!confirm('Excluir este roteiro?')) return;
    try {
      await deleteRoadmap(id);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (e: any) {
      alert(e?.payload?.message || 'Erro ao excluir');
    }
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <section>
      <h1>Meus Roteiros</h1>
      {error && <p role="alert" style={{ color: '#dc3545' }}>{error}</p>}
      {items.length === 0 && !error ? <p>Nenhum roteiro salvo ainda.</p> : null}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}>
        {items.map((it) => (
          <article key={it.id} style={{ border: '1px solid #333', padding: '.75rem', borderRadius: '.5rem' }}>
            <h3>{it.topic_title}</h3>
            <Button variant="secondary" onClick={() => onDelete(it.id)} aria-label={`Excluir ${it.topic_title}`}>Excluir</Button>
          </article>
        ))}
      </div>
    </section>
  );
}
