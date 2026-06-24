import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Integrante } from '../types/player.types';

interface Props {
  player: Integrante;
  onPress?: (player: Integrante) => void;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23273A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#23273A',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#374157',
  },
  initials: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E40AF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  date: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },
  badges: {
    flexDirection: 'row',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: 8,
  },
  badgeActive: {
    backgroundColor: '#059669',
  },
  badgeInactive: {
    backgroundColor: '#4B5563',
  },
  badgeText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default function PlayerCard({ player, onPress }: Props) {
  const initials = player.NombreCompleto
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  const fecha = new Date(
    player.FechaNacimiento
  ).toLocaleDateString();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(player)}
      activeOpacity={0.85}
    >
      {player.Fotografia ? (
        <Image
          source={{ uri: player.Fotografia }}
          style={styles.avatar}
        />
      ) : (
        <View style={styles.initials}>
          <Text style={styles.initialsText}>
            {initials}
          </Text>
        </View>
      )}

      <View style={styles.content}>
        <Text
          style={styles.name}
          numberOfLines={1}
        >
          {player.NombreCompleto}
        </Text>

        <Text style={styles.date}>
          Nacimiento: {fecha}
        </Text>

        <View style={styles.badges}>
          <Badge
            text={
              player.Activo
                ? 'Activo'
                : 'Inactivo'
            }
            active={player.Activo}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function Badge({
  text,
  active,
}: {
  text: string;
  active: boolean;
}) {
  return (
    <View
      style={[
        styles.badge,
        active
          ? styles.badgeActive
          : styles.badgeInactive,
      ]}
    >
      <Text style={styles.badgeText}>
        {text}
      </Text>
    </View>
  );
}