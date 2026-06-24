// src/components/shared/EmptyView.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EmptyView() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🏀</Text>
      <Text style={styles.title}>Sin jugadores</Text>
      <Text style={styles.subtitle}>No se encontraron jugadores en este momento.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 10 },
  icon:      { fontSize: 48 },
  title:     { fontSize: 18, fontWeight: '600', color: '#2C2C2A' },
  subtitle:  { fontSize: 14, color: '#888780', textAlign: 'center' },
});