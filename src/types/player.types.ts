// src/types/player.types.ts

// ─── Forma exacta del JSON que devuelve la API ──────────────────────────────
// Usamos una API pública de ejemplo: https://www.balldontlie.io
// Respuesta real: { data: Player[], meta: Meta }

export interface Player {
  id: number;
  first_name: string;
  last_name: string;
  position: string;           // 'PG' | 'SG' | 'SF' | 'PF' | 'C' | ''
  height: string;             // ej: "6-7"
  weight: string;             // ej: "210"
  jersey_number: string;
  college: string;
  country: string;
  draft_year: number | null;
  draft_round: number | null;
  draft_number: number | null;
  team: Team;
}

export interface Team {
  id: number;
  conference: string;         // 'East' | 'West'
  division: string;
  city: string;
  name: string;               // ej: "Lakers"
  full_name: string;          // ej: "Los Angeles Lakers"
  abbreviation: string;       // ej: "LAL"
}

// ─── Respuesta paginada de la API ───────────────────────────────────────────
export interface PlayersApiResponse {
  data: Player[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  total_pages: number;
  current_page: number;
  next_page: number | null;
  per_page: number;
  total_count: number;
}

// ─── Estado interno del hook ────────────────────────────────────────────────
export interface PlayersState {
  players: Integrante[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  currentPage: number;
  hasNextPage: boolean;
}

export interface Integrante {
  ID: string;
  SecretPass: string;
  NombreCompleto: string;
  Fotografia: string;
  FechaNacimiento: string; // ISO date string
  AuditoriaID: number;
  Activo: boolean;
  roles: string[] | null;
  CreatedAt: string; // ISO date string
  UpdatedAt: string; // ISO date string
  DeletedAt: string | null;
}