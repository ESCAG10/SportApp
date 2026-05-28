// src/services/player.service.ts
import axios from 'axios';
import type { Integrante } from '../types/player.types';

// ─── Configuración base de Axios ────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: 'https://api-mongo-go-production.up.railway.app',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Interceptor de errores (log centralizado) ──────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[API Error]', error.response?.status, error.message);
    return Promise.reject(error);
  }
);


// ─── Parámetros que acepta la función ───────────────────────────────────────
interface FetchPlayersParams {
  page?: number;
  perPage?: number;
  search?: string;       // filtra por nombre
}

// ─── Función principal del service ──────────────────────────────────────────
export const fetchPlayers = async (): Promise<Integrante[]> => {
  const response = await apiClient.get<Integrante[]>('/integrantes');
  return response.data;
};


// ─── Si necesitas un jugador individual en el futuro ────────────────────────
export const fetchPlayerById = async (id: string) => {
  const response = await apiClient.get<Integrante>(`/integrantes/${id}`);
  return response.data;
};