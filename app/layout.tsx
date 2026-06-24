import React from 'react';
// @ts-ignore: Ignore missing type declarations for expo-router in this environment
import { Stack } from 'expo-router';


export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Jugadores NBA',
          headerStyle: { backgroundColor: '#F8F7F4' },
          headerTintColor: '#2C2C2A',
          headerShadowVisible: false,
        }}
      />
    </Stack>
  );
}