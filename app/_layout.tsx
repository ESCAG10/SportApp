// app/_layout.tsx
import "../global.css"; // ← primera línea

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