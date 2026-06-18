import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Recursos Avanzados' }} />
      <Stack.Screen name="camera" options={{ title: 'Cámara' }} />
      <Stack.Screen name="location" options={{ title: 'Ubicación' }} />
      <Stack.Screen name="contacts" options={{ title: 'Contactos' }} />
    </Stack>
  );
}
