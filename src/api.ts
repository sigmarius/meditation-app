import axios from 'axios';
import { useAuthStore } from '@/stores/auth.store';

export const API_BASE = 'http://localhost:3000/api';

export const API_ROUTES = {
  auth: {
    login: `auth/login`,
    register: `auth/register`,
  },
  profile: `profile`,
  meditations: {
    getAll: `meditations`,
  },
  statistics: {
    getAll: `stats`,
    saveFeeling: `stats`,
    saveDuration: `stats`,
  },
};

// запрос на API с токеном при авторизации, или без токена
export function client(withToken: boolean = true) {
  const authStore = useAuthStore();
  const headers: Record<string, string> = {};

  if (withToken) {
    const token = authStore.getToken;

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return axios.create({
    baseURL: API_BASE,
    timeout: 10000,
    headers,
  });
}
