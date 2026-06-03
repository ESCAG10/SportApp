import { Image, Text, TouchableOpacity, View } from 'react-native';
import type { Integrante } from '../types/player.types';

interface Props {
  player: Integrante;
  onPress?: (player: Integrante) => void;
}

export default function PlayerCard({ player, onPress }: Props) {
  const initials = player.NombreCompleto.split(' ').map(n => n[0]).join('').toUpperCase();
  const fecha = new Date(player.FechaNacimiento).toLocaleDateString();

  return (
    <TouchableOpacity
      className="flex-row items-center bg-[#23273A] rounded-xl p-4 mb-3 border border-[#23273A] shadow-sm active:opacity-80"
      onPress={() => onPress?.(player)}
      activeOpacity={0.85}
    >
      {player.Fotografia ? (
        <Image source={{ uri: player.Fotografia }} className="w-12 h-12 rounded-full bg-gray-700" />
      ) : (
        <View className="w-12 h-12 rounded-full bg-blue-700 items-center justify-center">
          <Text className="text-white text-lg font-bold">{initials}</Text>
        </View>
      )}

      <View className="flex-1 ml-4">
        <Text className="text-white text-base font-semibold" numberOfLines={1}>
          {player.NombreCompleto}
        </Text>
        <Text className="text-gray-400 text-xs mt-0.5">Nacimiento: {fecha}</Text>
        <View className="flex-row mt-1">
          <Badge
            text={player.Activo ? 'Activo' : 'Inactivo'}
            color={player.Activo ? 'bg-emerald-600' : 'bg-gray-600'}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function Badge({ text, color }: { text: string; color: string }) {
  return (
    <View className={`px-3 py-0.5 rounded-full ${color} mr-2`}>
      <Text className="text-xs text-white font-semibold">{text}</Text>
    </View>
  );
}