import { tokenStore } from './token';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
// Removido timeout: requisicoes podem ser longas

type ApiOptions = {
  auth?: boolean;
};

export type ApiError = {
  ok: false;
  status: number;
  payload?: unknown;
};

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
  options: ApiOptions = {}
): Promise<T> {
  // Removido AbortController/timeout
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  headers.set('Accept', 'application/json');

  if (options.auth) {
    const token = tokenStore.get();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const url = `${BASE_URL}${path}`;

  try {
    const res = await fetch(url, {
      ...init,
      headers,
      cache: 'no-store',
    });

    if (!res.ok) {
      let payload: unknown;
      try { payload = await res.json(); } catch { /* ignore */ }

      if (res.status === 401 && typeof window !== 'undefined') {
        tokenStore.clear();
        try { window.location.href = '/login'; } catch {}
      }

      const err: ApiError = { ok: false, status: res.status, payload };
      throw err;
    }

    if (res.status === 204) {
      return undefined as unknown as T;
    }

    const data = (await res.json()) as T;
    return data;
  } catch (e) {
    if ((e as ApiError).status) throw e;
    const err: ApiError = { ok: false, status: 0, payload: { message: 'Network error' } };
    throw err;
  }
}
