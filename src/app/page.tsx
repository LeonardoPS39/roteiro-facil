import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 style={{ margin: '1rem 0' }}>{process.env.NEXT_PUBLIC_APP_NAME || 'Roteiro Facil'}</h1>
      <p>Gere roteiros de estudo e organize sua trilha de aprendizado.</p>
      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        <Link href="/gerar">Gerar</Link>
        <Link href="/roteiros">Meus Roteiros</Link>
        <Link href="/perfil">Perfil</Link>
      </div>
    </div>
  );
}
