// src/components/shared/LoadingView.tsx
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

interface Props {
  message?: string;
}

export default function LoadingView({ message = 'Cargando jugadores...' }: Props) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#534AB7" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  text:      { fontSize: 15, color: '#888780' },
});