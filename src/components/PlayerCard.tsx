import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Integrante } from '../types/player.types';

interface Props {
  player: Integrante;
  onPress?: (player: Integrante) => void;
}

export default function PlayerCard({ player, onPress }: Props) {
  // Si hay fotografía, úsala; si no, muestra iniciales
  const initials = player.NombreCompleto.split(' ').map(n => n[0]).join('').toUpperCase();
  const fecha = new Date(player.FechaNacimiento).toLocaleDateString();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(player)}
      activeOpacity={0.75}
    >
      {/* Avatar o iniciales */}
      {player.Fotografia ? (
        <Image source={{ uri: player.Fotografia }} style={styles.avatarImg} />
      ) : (
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
      )}

      {/* Info central */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{player.NombreCompleto}</Text>
        <Text style={styles.meta}>Nacimiento: {fecha}</Text>
        <Text style={[styles.status, { color: player.Activo ? '#388E3C' : '#B00020' }]}>
          {player.Activo ? 'Activo' : 'Inactivo'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 0.5,
    borderColor: '#E0DED8',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEEDFE',
    flexShrink: 0,
  },
  avatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    resizeMode: 'cover',
    backgroundColor: '#EEEDFE',
  },
  initials:  { fontSize: 18, fontWeight: '600', color: '#534AB7' },
  info:      { flex: 1, gap: 3 },
  name:      { fontSize: 15, fontWeight: '600', color: '#2C2C2A' },
  meta:      { fontSize: 13, color: '#888780' },
  status:    { fontSize: 13, fontWeight: 'bold', marginTop: 2 },
});