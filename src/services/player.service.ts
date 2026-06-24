import type { Integrante } from '../types/player.types';

export interface CreatePlayerDTO {
  id_integrante_liga: string;
  nombre_completo: string;
  secret_pass?: string;
  fotografia?: string;
  fecha_nacimiento?: string;
  auditoria_id?: number;
  activo?: boolean;
  roles?: string[];
}

export const createPlayer = async (
  data: CreatePlayerDTO
): Promise<Integrante> => {
  
  return apiFetch<Integrante>("/integrantes", {
    method: "POST",
    body: JSON.stringify(data),
  });
};



// ─── Configuración base de API ──────────────────────────────────────────────
const BASE_URL = 'https://api-mongo-go-production.up.railway.app';
const TIMEOUT = 10000;

// ─── Función auxiliar para hacer requests con timeout ──────────────────────
const apiFetch = async <T>(endpoint: string, options?: RequestInit): Promise<T> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      console.error('[API Error]', response.status, response.statusText);
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('[API Error]', error instanceof Error ? error.message : String(error));
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

// ─── Parámetros que acepta la función ───────────────────────────────────────
interface FetchPlayersParams {
  page?: number;
  perPage?: number;
  search?: string;       // filtra por nombre
}

// ─── Función principal del service ──────────────────────────────────────────
export const fetchPlayers = async (): Promise<Integrante[]> => {
  return apiFetch<Integrante[]>('/integrantes');
};


// ─── Si necesitas un jugador individual en el futuro ────────────────────────
export const fetchPlayerById = async (id: string): Promise<Integrante> => {
  return apiFetch<Integrante>(`/integrantes/${id}`);
};