import { useCallback } from 'react';
import { Alert } from 'react-native';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';

export type ResourceName = 'camera' | 'location' | 'contacts';
export type PermissionState = 'undetermined' | 'granted' | 'denied';

// Pide el permiso de cada recurso (abre el diálogo del sistema).
const requesters: Record<ResourceName, () => Promise<{ status: string }>> = {
  camera: () => Camera.requestCameraPermissionsAsync(),
  location: () => Location.requestForegroundPermissionsAsync(),
  contacts: () => Contacts.requestPermissionsAsync(),
};

// Consulta el permiso de cada recurso, sin abrir el diálogo.
const getters: Record<ResourceName, () => Promise<{ status: string }>> = {
  camera: () => Camera.getCameraPermissionsAsync(),
  location: () => Location.getForegroundPermissionsAsync(),
  contacts: () => Contacts.getPermissionsAsync(),
};

const deniedMessages: Record<ResourceName, string> = {
  camera: 'Sin permiso de cámara podés elegir una foto desde la galería.',
  location: 'Sin permiso de ubicación podés ingresar la dirección manualmente.',
  contacts: 'Sin permiso de contactos podés cargar el contacto manualmente.',
};

export function usePermissions() {
  const request = useCallback(async (resource: ResourceName): Promise<PermissionState> => {
    const response = await requesters[resource]();
    return response.status as PermissionState;
  }, []);

  const check = useCallback(async (resource: ResourceName): Promise<PermissionState> => {
    const response = await getters[resource]();
    return response.status as PermissionState;
  }, []);

  const requestAll = useCallback(async () => {
    await Promise.all([request('camera'), request('location'), request('contacts')]);
  }, [request]);

  const showDeniedAlert = useCallback((resource: ResourceName) => {
    Alert.alert('Permiso denegado', deniedMessages[resource]);
  }, []);

  return { check, requestAll, showDeniedAlert };
}
