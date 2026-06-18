import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { usePermissions } from '../hooks/usePermissions';

type Coords = {
  latitude: number;
  longitude: number;
};

export default function LocationScreen() {
  const { check, showDeniedAlert } = usePermissions();
  const [granted, setGranted] = useState<boolean | null>(null);
  const [coords, setCoords] = useState<Coords | null>(null);
  const [manualAddress, setManualAddress] = useState('');
  const [savedAddress, setSavedAddress] = useState<string | null>(null);

  useEffect(() => {
    check('location').then((state) => {
      setGranted(state === 'granted');
      if (state !== 'granted') {
        showDeniedAlert('location');
      }
    });
  }, [check, showDeniedAlert]);

  const getLocation = async () => {
    const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    setCoords({ latitude: position.coords.latitude, longitude: position.coords.longitude });
  };

  const saveManualAddress = () => {
    const address = manualAddress.trim();
    if (address) {
      setSavedAddress(address);
    }
  };

  if (granted === null) {
    return (
      <View style={styles.container}>
        <Text>Verificando permiso...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {granted && (
        <View style={styles.box}>
          <Button title="Obtener mi ubicación" onPress={getLocation} />
          {coords && (
            <Text style={styles.result}>
              Latitud: {coords.latitude.toFixed(6)}{'\n'}
              Longitud: {coords.longitude.toFixed(6)}
            </Text>
          )}
        </View>
      )}

      {!granted && (
        <View style={styles.box}>
          <Text style={styles.message}>
            Permiso de ubicación denegado. Alternativa: ingresá tu dirección manualmente.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Av. San Martín 1234"
            value={manualAddress}
            onChangeText={setManualAddress}
          />
          <Button title="Guardar dirección" onPress={saveManualAddress} />
          {savedAddress && <Text style={styles.result}>Dirección: {savedAddress}</Text>}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  box: { gap: 12 },
  message: { fontSize: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 15 },
  result: { fontSize: 16, fontWeight: '600' },
});
