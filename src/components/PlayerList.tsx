// src/components/PlayerList.tsx

import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import type { Integrante } from '../types/player.types';

import PlayerCard from './PlayerCard';
import PlayerCreateModal from './PlayerCreateModal';
import PlayerDetail from './PlayerDetail';
import EmptyView from './shared/EmptyView';

const PlayerCreateModalComponent =
  PlayerCreateModal as unknown as React.ComponentType<{
    visible: boolean;
    onClose: () => void;
    onCreated: () => void;
  }>;

interface Props {
  players: Integrante[];
  isRefreshing: boolean;
  isLoadingMore: boolean;
  hasNextPage: boolean;
  onRefresh: () => void;
  onEndReached?: () => void;
}

export default function PlayerList({
  players,
  isRefreshing,
  isLoadingMore,
  hasNextPage,
  onRefresh,
  onEndReached,
}: Props) {

  const [selectedPlayer, setSelectedPlayer] =
    useState<Integrante | null>(null);

  const [createVisible, setCreateVisible] =
    useState(false);

  return (
    <View style={{ flex: 1 }}>

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => setCreateVisible(true)}
      >
        <Text style={styles.createButtonText}>
          Nuevo Jugador
        </Text>
      </TouchableOpacity>

      <FlatList
        data={players}
        keyExtractor={(item) => item.ID}
        renderItem={({ item }) => (
          <PlayerCard
            player={item}
            onPress={setSelectedPlayer}
          />
        )}
        contentContainerStyle={styles.content}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onEndReached={
          hasNextPage ? onEndReached : undefined
        }
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          isLoadingMore ? (
            <ActivityIndicator
              style={styles.footer}
              color="#534AB7"
            />
          ) : null
        }
        ListEmptyComponent={<EmptyView />}
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={5}
      />

      <PlayerDetail
        visible={selectedPlayer !== null}
        player={selectedPlayer as React.ComponentProps<typeof PlayerDetail>['player']}
        onClose={() => setSelectedPlayer(null)}
      />

      <PlayerCreateModalComponent
        visible={createVisible}
        onClose={() => setCreateVisible(false)}
        onCreated={() => {
          onRefresh();
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    flexGrow: 1,
  },

  footer: {
    paddingVertical: 20,
  },

  createButton: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: '#534AB7',
    padding: 12,
    borderRadius: 10,
  },

  createButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});