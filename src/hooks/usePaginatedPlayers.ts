import { useState } from 'react';
import type { Integrante } from '../types/player.types';

export function usePaginatedPlayers() {
  const [players, setPlayers] = useState<Integrante[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1); // Placeholder, ya que la API no soporta paginación
  const [totalPlayers, setTotalPlayers] = useState(0); // Total de jugadores cargados

  const onRefresh = () => {
    // Aquí iría la lógica para refrescar la lista (pull-to-refresh)
    console.log('Refrescando jugadores...');
  };
  const onNextPage = () => {
    // Aquí iría la lógica para cargar la siguiente página
    console.log('Cargando siguiente página...');
  };

  const onPreviousPage = () => {
    // Aquí iría la lógica para cargar la página anterior
    console.log('Cargando página anterior...');
  }

  return {
    players,
    isLoading,
    isRefreshing,
    error,
    hasNextPage,
    currentPage,
    totalPages,
    totalPlayers
    , onRefresh
    , onNextPage
    , onPreviousPage
  };
}