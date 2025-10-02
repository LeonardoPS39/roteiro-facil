"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { tokenStore } from '@/lib/token';

export default function DashboardPage() {
  const router = useRouter();
  useEffect(() => {
    if (!tokenStore.get()) router.push('/login');
    else router.push('/gerar');
  }, [router]);
  return <p>Redirecionando...</p>;
}
