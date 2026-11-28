import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function AcelerometroScreen() {
  const router = useRouter();
  const { colores } = useTheme();
  const [datos, setDatos] = useState({ x: 0, y: 0, z: 0 });
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;

    Accelerometer.setUpdateInterval(300);
    const subscription = Accelerometer.addListener((data) => {
      setDatos(data);
    });

    return () => subscription.remove();
  }, [activo]);

  return (
    <View style={[styles.container, { backgroundColor: colores.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backTexto, { color: colores.primary }]}>← Volver</Text>
        </Pressable>
        <Text style={[styles.titulo, { color: colores.text }]}>Acelerómetro</Text>
      </View>

      <View style={styles.center}>
        <Text style={styles.emoji}>🌀</Text>
        <Text style={[styles.subtitulo, { color: colores.textMuted }]}>
          {activo ? 'Mové el celular' : 'Activalo para ver los datos'}
        </Text>

        <View style={styles.ejes}>
          <View style={[styles.ejeBox, { backgroundColor: colores.bgCard, borderColor: colores.border }]}>
            <Text style={[styles.ejeLabel, { color: '#e74c3c' }]}>X</Text>
            <Text style={[styles.ejeValor, { color: colores.text }]}>{datos.x.toFixed(3)}</Text>
          </View>
          <View style={[styles.ejeBox, { backgroundColor: colores.bgCard, borderColor: colores.border }]}>
            <Text style={[styles.ejeLabel, { color: '#27ae60' }]}>Y</Text>
            <Text style={[styles.ejeValor, { color: colores.text }]}>{datos.y.toFixed(3)}</Text>
          </View>
          <View style={[styles.ejeBox, { backgroundColor: colores.bgCard, borderColor: colores.border }]}>
            <Text style={[styles.ejeLabel, { color: '#4a6fa5' }]}>Z</Text>
            <Text style={[styles.ejeValor, { color: colores.text }]}>{datos.z.toFixed(3)}</Text>
          </View>
        </View>

        <Pressable
          onPress={() => setActivo(!activo)}
          style={[styles.boton, { backgroundColor: activo ? colores.error : colores.primary }]}
        >
          <Text style={styles.botonTexto}>
            {activo ? '⏸ Detener' : '▶ Iniciar'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  header: { marginBottom: 20 },
  backBtn: { marginBottom: 12 },
  backTexto: { fontSize: 16, fontWeight: '600' },
  titulo: { fontSize: 28, fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 },
  emoji: { fontSize: 80 },
  subtitulo: { fontSize: 16, textAlign: 'center' },
  ejes: { width: '100%', gap: 12, marginTop: 20 },
  ejeBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
  },
  ejeLabel: { fontSize: 24, fontWeight: 'bold' },
  ejeValor: { fontSize: 22, fontWeight: '600', fontFamily: 'monospace' },
  boton: { padding: 18, borderRadius: 12, width: '100%', alignItems: 'center', marginTop: 20 },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
});