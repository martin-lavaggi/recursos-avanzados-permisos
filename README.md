# Recursos Avanzados — Cámara, Ubicación y Contactos

App de React Native + Expo que integra tres recursos nativos (cámara, ubicación
GPS y contactos) con manejo de permisos múltiples y un fallback por cada recurso
cuando el permiso es denegado.

## Requisitos

- Node.js 18 o superior
- Expo Go en un dispositivo físico, o un emulador Android / simulador iOS

## Instalación

```bash
npm install
```

## Correr la app

```bash
npx expo start
```

Luego:

- **Dispositivo físico:** escanear el QR con la app Expo Go
- **Android:** presionar `a`
- **iOS:** presionar `i`

## Qué hace

- Pantalla principal con acceso a Cámara, Ubicación y Contactos, y solicitud de
  los tres permisos al iniciar.
- **Cámara:** toma una foto; si se deniega el permiso, permite elegir una imagen
  de la galería.
- **Ubicación:** obtiene las coordenadas por GPS; si se deniega, permite ingresar
  una dirección manualmente.
- **Contactos:** lee la agenda del dispositivo; si se deniega, permite cargar un
  contacto a mano.
