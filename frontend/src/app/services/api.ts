import axios from 'axios';

/**
 * URL base da API (backend Fastify).
 * Configurável via variável de ambiente VITE_API_URL (arquivo .env).
 */
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const TOKEN_KEY = 'habit-tracker:token';
export const USER_KEY = 'habit-tracker:user';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Anexa automaticamente o token JWT (quando existir) em todas as requisições.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Se o token expirar/for inválido (401), limpa a sessão local e avisa o app.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      window.dispatchEvent(new CustomEvent('habit-tracker:unauthorized'));
    }
    return Promise.reject(error);
  }
);

/**
 * Extrai uma mensagem de erro amigável de uma resposta de erro do axios,
 * usando o formato { message: string } que a API sempre retorna.
 */
export function getApiErrorMessage(error: unknown, fallback = 'Ocorreu um erro. Tente novamente.'): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (data?.message) return data.message;
    if (error.code === 'ERR_NETWORK') {
      return 'Não foi possível conectar à API. Verifique se o backend está rodando.';
    }
  }
  return fallback;
}

export default api;
