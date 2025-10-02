import { apiFetch } from './api';
import { tokenStore } from './token';
import type {
  UserCreate,
  UserLogin,
  AuthResponse,
  UserUpdate,
  RoadmapRequest,
  RoadmapResponse,
  SaveRoadmapRequest,
  RoadmapSaved,
} from './types';

export async function signup(input: UserCreate): Promise<{ message: string } | AuthResponse> {
  return apiFetch('/auth/cadastro', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function login(input: UserLogin): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse | { access_token?: string; token?: string; [k: string]: any }>(
    '/auth/login',
    { method: 'POST', body: JSON.stringify(input) }
  );
  const access_token = (data as any).access_token || (data as any).token;
  if (!access_token || typeof access_token !== 'string') {
    throw { ok: false, status: 500, payload: { message: 'Token ausente na resposta de login' } };
  }
  tokenStore.set(access_token);
  return { access_token };
}

export async function updateMe(input: UserUpdate): Promise<{ message?: string } & Record<string, any>> {
  return apiFetch('/auth/update', { method: 'PUT', body: JSON.stringify(input) }, { auth: true });
}

export async function deleteMe(): Promise<{ message?: string } & Record<string, any>> {
  return apiFetch('/auth/delete', { method: 'DELETE' }, { auth: true });
}

export async function generateRoadmap(input: RoadmapRequest): Promise<RoadmapResponse> {
  return apiFetch('/api/gerar-roteiro', { method: 'POST', body: JSON.stringify(input) }, { auth: true });
}

export async function saveRoadmap(input: SaveRoadmapRequest): Promise<RoadmapSaved | { message?: string } & Record<string, any>> {
  return apiFetch('/api/salvar-roteiro', { method: 'POST', body: JSON.stringify(input) }, { auth: true });
}

export async function listRoadmaps(): Promise<RoadmapSaved[]> {
  const raw = await apiFetch<unknown>('/api/roteiros', { method: 'GET' }, { auth: true });
  const arr = Array.isArray(raw)
    ? raw
    : (raw && typeof raw === 'object'
        ? ((raw as any).roteiros ?? (raw as any).items ?? (raw as any).data ?? (raw as any).results)
        : undefined);
  const safe: any[] = Array.isArray(arr) ? arr : [];
  return safe.map((r) => ({
    id: String(r.id ?? r.roteiro_id ?? r.uuid ?? r._id ?? ''),
    topic_title: String(r.topic_title ?? r.title ?? r.name ?? 'Roteiro'),
    created_at: r.created_at ?? r.createdAt ?? undefined,
  }));
}

export async function deleteRoadmap(id: string): Promise<{ message?: string } & Record<string, any>> {
  return apiFetch(`/api/roteiros/${id}`, { method: 'DELETE' }, { auth: true });
}
