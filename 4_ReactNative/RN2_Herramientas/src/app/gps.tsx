import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function GpsScreen() {
  const router = useRouter();
  const { colores } = useTheme();
  const [ubicacion, setUbicacion] = useState<any>(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerUbicacion();
  }, []);

  const obtenerUbicacion = async () => {
    setCargando(true);
    setError('');

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Permiso de ubicación denegado');
        setCargando(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setUbicacion(loc.coords);
    } catch (e) {
      setError('Error al obtener la ubicación');
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colores.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backTexto, { color: colores.primary }]}>← Volver</Text>
        </Pressable>
        <Text style={[styles.titulo, { color: colores.text }]}>Ubicación GPS</Text>
      </View>

      {cargando && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colores.primary} />
          <Text style={[styles.texto, { color: colores.textMuted }]}>
            Obteniendo ubicación...
          </Text>
        </View>
      )}

      {error ? (
        <View style={styles.center}>
          <Text style={[styles.error, { color: colores.error }]}>{error}</Text>
        </View>
      ) : null}

      {ubicacion && (
        <View
          style={[
            styles.infoBox,
            { backgroundColor: colores.bgCard, borderColor: colores.border },
          ]}
        >
          <Text style={[styles.infoTitulo, { color: colores.text }]}>
            📍 Ubicación actual
          </Text>

          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colores.textMuted }]}>
              Latitud
            </Text>
            <Text style={[styles.infoValor, { color: colores.text }]}>
              {ubicacion.latitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colores.textMuted }]}>
              Longitud
            </Text>
            <Text style={[styles.infoValor, { color: colores.text }]}>
              {ubicacion.longitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colores.textMuted }]}>
              Altitud
            </Text>
            <Text style={[styles.infoValor, { color: colores.text }]}>
              {ubicacion.altitude?.toFixed(2) || 'N/A'} m
            </Text>
          </View>
        </View>
      )}

      <Pressable
        onPress={obtenerUbicacion}
        style={[styles.boton, { backgroundColor: colores.primary }]}
      >
        <Text style={styles.botonTexto}> Actualizar ubicación</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  header: { marginBottom: 20 },
  backBtn: { marginBottom: 12 },
  backTexto: { fontSize: 16, fontWeight: '600' },
  titulo: { fontSize: 28, fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  texto: { fontSize: 14, marginTop: 12 },
  error: { fontSize: 16, textAlign: 'center' },
  infoBox: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  infoTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(128,128,128,0.15)',
  },
  infoLabel: { fontSize: 14, fontWeight: '600' },
  infoValor: { fontSize: 15, fontWeight: '500', fontFamily: 'monospace' },
  boton: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
});