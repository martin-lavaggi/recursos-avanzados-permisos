import { useEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { usePermissions } from '../hooks/usePermissions';

export default function Home() {
  const router = useRouter();
  const { requestAll } = usePermissions();

  useEffect(() => {
    requestAll();
  }, [requestAll]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Elegí un recurso</Text>
      <Button title="Cámara" onPress={() => router.push('/camera')} />
      <Button title="Ubicación" onPress={() => router.push('/location')} />
      <Button title="Contactos" onPress={() => router.push('/contacts')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', gap: 16 },
  title: { fontSize: 22, fontWeight: '600', textAlign: 'center', marginBottom: 12 },
});
