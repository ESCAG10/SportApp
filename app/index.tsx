// app/index.tsx
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import PlayerList from '../src/components/PlayerList';
import ErrorView from '../src/components/shared/ErrorView';
import LoadingView from '../src/components/shared/LoadingView';
import { usePaginatedPlayers } from '../src/hooks/usePaginatedPlayers';
import type { Integrante } from '../src/types/player.types';

const PlayerListWithPlayerPress = PlayerList as React.ComponentType<
  React.ComponentProps<typeof PlayerList> & {
    onPlayerPress?: (player: Integrante) => void;
  }
>;

export default function PlayersScreen() {
  const {
    players,
    currentPage,
    totalPages,
    totalPlayers,
    isLoading,
    isRefreshing,
    onRefresh,
    onNextPage,
    error,
  } = usePaginatedPlayers();

  const handlePlayerPress = (player: Integrante) => {
    // Aquí puedes navegar a un detalle en el futuro:
    // router.push({ pathname: '/player/[id]', params: { id: player.id } });
    console.log('Jugador seleccionado:', player.NombreCompleto, player.Activo);
  };

  // ─── Estados de pantalla completa ─────────────────────────────────────
  if (isLoading && players.length === 0) {
    return <LoadingView />;
  }

  if (error && players.length === 0) {
    function loadPlayers(): void {
      throw new Error('Function not implemented.');
    }

    return <ErrorView message={error} onRetry={loadPlayers} />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Jugadores NBA</Text>
        <Text style={styles.subtitle}>{totalPlayers} jugadores en total</Text>
      </View>

      <PlayerListWithPlayerPress
        players={players}
        isRefreshing={isRefreshing}
        isLoadingMore={isLoading && players.length > 0}
        hasNextPage={currentPage < totalPages}
        onRefresh={onRefresh}
        onEndReached={onNextPage}
        onPlayerPress={handlePlayerPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F7F4' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: '600', color: '#2C2C2A' },
  subtitle: { fontSize: 14, color: '#888780', marginTop: 4 },
});