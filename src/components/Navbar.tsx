"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import { tokenStore } from '@/lib/token';

export function Navbar() {
  const [hasToken, setHasToken] = useState<boolean>(false);
  useEffect(() => {
    setHasToken(!!tokenStore.get());
    const i = setInterval(() => setHasToken(!!tokenStore.get()), 500);
    return () => clearInterval(i);
  }, []);

  const logout = () => {
    tokenStore.clear();
    window.location.href = '/login';
  };

  const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Roteiro Facil';

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}><Link href="/">{appName}</Link></div>
      <div className={styles.links}>
        {!hasToken ? (
          <>
            <Link className={styles.link} href="/login">Login</Link>
            <Link className={styles.link} href="/cadastro">Cadastro</Link>
          </>
        ) : (
          <>
            <Link className={styles.link} href="/gerar">Gerar</Link>
            <Link className={styles.link} href="/roteiros">Meus Roteiros</Link>
            <Link className={styles.link} href="/dashboard">Dashboard</Link>
            <button aria-label="Sair" className={styles.link} onClick={logout}>Sair</button>
          </>
        )}
      </div>
    </nav>
  );
}
