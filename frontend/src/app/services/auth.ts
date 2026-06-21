import { api, TOKEN_KEY, USER_KEY } from './api';

export interface AuthUser {
  id: number;
  nome: string;
  email: string;
}

interface JwtPayload {
  id: number;
  email: string;
}

/**
 * Decodifica o payload de um JWT no formato header.payload.signature
 * sem precisar de nenhuma biblioteca extra (apenas base64url -> JSON).
 */
function decodeJwtPayload(token: string): JwtPayload {
  const base64Url = token.split('.')[1];
  if (!base64Url) throw new Error('Token JWT inválido');
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const json = atob(base64);
  return JSON.parse(json) as JwtPayload;
}

function persistSession(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * POST /auth/login -> { message, token }
 * O token só carrega { id, email }, então buscamos o nome em GET /usuarios/:id.
 */
export async function login(email: string, senha: string): Promise<AuthUser> {
  const { data } = await api.post<{ token: string }>('/auth/login', { email, senha });
  const { id } = decodeJwtPayload(data.token);

  // Guarda o token primeiro: a próxima chamada (GET /usuarios/:id) exige Authorization.
  localStorage.setItem(TOKEN_KEY, data.token);

  const { data: usuario } = await api.get<{ id: number; nome: string; email: string }>(`/usuarios/${id}`);

  const user: AuthUser = { id: usuario.id, nome: usuario.nome, email: usuario.email };
  persistSession(data.token, user);
  return user;
}

/**
 * POST /usuarios (cadastro público) seguido de login automático.
 */
export async function signup(nome: string, email: string, senha: string): Promise<AuthUser> {
  await api.post('/usuarios', { nome, email, senha });
  return login(email, senha);
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/** Restaura a sessão salva no localStorage (login persistente entre recarregamentos). */
export function getStoredSession(): AuthUser | null {
  const token = localStorage.getItem(TOKEN_KEY);
  const rawUser = localStorage.getItem(USER_KEY);
  if (!token || !rawUser) return null;
  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    return null;
  }
}

/** Atualiza nome e/ou senha do usuário logado (PUT /usuarios/:id). */
export async function updateProfile(
  id: number,
  payload: { nome?: string; senha?: string }
): Promise<AuthUser> {
  const { data } = await api.put<{ id: number; nome: string; email: string }>(`/usuarios/${id}`, payload);

  const updated: AuthUser = { id: data.id, nome: data.nome, email: data.email };
  localStorage.setItem(USER_KEY, JSON.stringify(updated));
  return updated;
}
