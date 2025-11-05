import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';

export default function App() {
  const [cameraPermission, setCameraPermission] = useState<any>(null);
  const [locationPermission, setLocationPermission] = useState<any>(null);

  useEffect(() => {
    (async () => {
      // Solicitar permisos de cámara
      const { status: camStatus } = await Camera.requestCameraPermissionsAsync();
      // Solicitar permisos de ubicación
      const { status: locStatus } = await Location.requestForegroundPermissionsAsync();

      setCameraPermission(camStatus);
      setLocationPermission(locStatus);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión de Permisos</Text>

      <Text style={styles.label}>
        📷 Cámara: {cameraPermission === 'granted' ? '✅ Permitido' : '❌ Denegado'}
      </Text>

      <Text style={styles.label}>
        📍 Ubicación: {locationPermission === 'granted' ? '✅ Permitido' : '❌ Denegado'}
      </Text>

      {cameraPermission === 'denied' && (
        <Text style={styles.warning}>
          ⚠️ Activa el permiso de cámara desde Configuración.
        </Text>
      )}

      {locationPermission === 'denied' && (
        <Text style={styles.warning}>
          ⚠️ Activa el permiso de ubicación desde Configuración.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6F6F6',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginVertical: 5,
  },
  warning: {
    fontSize: 13,
    color: 'red',
    marginTop: 10,
  },
});
