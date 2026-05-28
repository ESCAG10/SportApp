// src/components/PlayerList.tsx
import { ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import type { Integrante } from '../types/player.types';
import PlayerCard from './PlayerCard';
import EmptyView from './shared/EmptyView';

interface Props {
  players: Integrante[];
  isRefreshing: boolean;
  isLoadingMore: boolean;
  hasNextPage: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  onPlayerPress?: (player: Integrante) => void;
}

export default function PlayerList({
  players,
  isRefreshing,
  isLoadingMore,
  onRefresh,
  onEndReached,
  onPlayerPress,
}: Props) {
  return (
    <FlatList
      data={players}
      keyExtractor={(item) => item.ID}
      renderItem={({ item }) => (
        <PlayerCard player={item} onPress={onPlayerPress} />
      )}
      contentContainerStyle={styles.content}

      // Pull-to-refresh nativo del sistema operativo
      refreshing={isRefreshing}
      onRefresh={onRefresh}

      // Paginación: se dispara cuando queda un 20% de lista por ver
      onEndReached={onEndReached}
      onEndReachedThreshold={0.2}

      // Spinner al fondo cuando carga más páginas
      ListFooterComponent={
        isLoadingMore
          ? <ActivityIndicator style={styles.footer} color="#534AB7" />
          : null
      }

      ListEmptyComponent={<EmptyView />}

      // Optimizaciones de rendimiento para listas largas
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, flexGrow: 1 },
  footer:  { paddingVertical: 20 },
});