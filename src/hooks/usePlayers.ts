import { useCallback, useEffect, useState } from 'react';
import type { PlayersState } from '../types/player.types';

// Simple local fetch implementation because player.types doesn't export fetchPlayers
async function fetchPlayers(): Promise<any[]> {
  const res = await fetch('/players');
  if (!res.ok) throw new Error('Network response was not ok');
  return res.json();
}

// Estado inicial centralizado — fácil de resetear
const INITIAL_STATE: PlayersState = {
  players: [],
  isLoading: true,
  isRefreshing: false,
  error: null,
  currentPage: 1,
  hasNextPage: false,
};

export function usePlayers() {
  const [state, setState] = useState<PlayersState>(INITIAL_STATE);

  // Helper para actualizar solo los campos que cambian
  const updateState = (patch: Partial<PlayersState>) => {
    setState(prev => ({ ...prev, ...patch }));
  };

  // ─── Carga inicial o recarga completa ──────────────────────────────────
  const loadPlayers = useCallback(async () => {
    updateState({ isLoading: true, error: null });
    try {
      const data = await fetchPlayers();
      updateState({
        players: data,
        hasNextPage: false, // No hay paginación en la API actual
        currentPage: 1,
      });
    } catch (err) {
      updateState({
        error: 'No se pudo cargar la lista de integrantes. Verifica tu conexión.',
      });
    } finally {
      updateState({ isLoading: false });
    }
  }, []);

  // ─── Pull-to-refresh (el usuario jala hacia abajo en la lista) ──────────
  const refreshPlayers = useCallback(async () => {
    updateState({ isRefreshing: true, error: null });
    try {
      const data = await fetchPlayers();
      updateState({
        players: data,
        hasNextPage: false,
        currentPage: 1,
      });
    } catch (err) {
      updateState({ error: 'Error al refrescar.' });
    } finally {
      updateState({ isRefreshing: false });
    }
  }, []);

  // ─── Paginación: deshabilitada porque la API no la soporta ─────────────
  const loadMorePlayers = useCallback(async () => {
    // No hay paginación, no hace nada
    return;
  }, []);

  // Se ejecuta una vez al montar el componente que use este hook
  useEffect(() => {
    loadPlayers();
  }, [loadPlayers]);

  return {
    ...state,                // players, isLoading, isRefreshing, error, etc.
    loadPlayers,             // recarga total
    refreshPlayers,          // pull-to-refresh
    loadMorePlayers,         // paginación (no-op)
  };
}