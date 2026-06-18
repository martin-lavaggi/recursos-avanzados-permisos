import { useEffect, useRef, useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { usePermissions } from '../hooks/usePermissions';

export default function CameraScreen() {
  const { check, showDeniedAlert } = usePermissions();
  const [granted, setGranted] = useState<boolean | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    check('camera').then((state) => {
      setGranted(state === 'granted');
      if (state !== 'granted') {
        showDeniedAlert('camera');
      }
    });
  }, [check, showDeniedAlert]);

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo) {
      setPhotoUri(photo.uri);
    }
  };

  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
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
      {granted && !photoUri && (
        <View style={styles.cameraBox}>
          <CameraView ref={cameraRef} style={styles.camera} />
          <Button title="Tomar foto" onPress={takePhoto} />
        </View>
      )}

      {!granted && !photoUri && (
        <View style={styles.fallbackBox}>
          <Text style={styles.message}>
            Permiso de cámara denegado. Alternativa: elegí una foto desde la galería.
          </Text>
          <Button title="Elegir de la galería" onPress={pickFromGallery} />
        </View>
      )}

      {photoUri && <Image source={{ uri: photoUri }} style={styles.preview} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
  cameraBox: { flex: 1, gap: 12 },
  camera: { flex: 1, borderRadius: 8 },
  fallbackBox: { gap: 12 },
  message: { fontSize: 16 },
  preview: { flex: 1, borderRadius: 8 },
});
