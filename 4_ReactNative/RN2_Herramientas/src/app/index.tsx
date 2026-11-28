import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function HomeScreen() {
  const router = useRouter();
  const { tema, toggleTema, colores } = useTheme();

  const herramientas = [
    { id: 'camara', nombre: 'Cámara', emoji: '📷', ruta: '/camara' },
    { id: 'qr', nombre: 'Lector QR', emoji: '📱', ruta: '/qr' },
    { id: 'gps', nombre: 'GPS', emoji: '📍', ruta: '/gps' },
    { id: 'acelerometro', nombre: 'Acelerómetro', emoji: '🌀', ruta: '/acelerometro' },
    { id: 'giroscopio', nombre: 'Giroscopio', emoji: '🧭', ruta: '/giroscopio' },
    { id: 'biometria', nombre: 'Biometría', emoji: '🔐', ruta: '/biometria' },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colores.bg }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.emoji}>📱</Text>
          <Text style={[styles.titulo, { color: colores.text }]}>
            Herramientas del Celular
          </Text>
          <Text style={[styles.subtitulo, { color: colores.textMuted }]}>
            Probá las funcionalidades nativas de React Native
          </Text>

          <Pressable
            onPress={toggleTema}
            style={[styles.temaBtn, { borderColor: colores.border }]}
          >
            <Text style={styles.temaIcono}>{tema === 'light' ? '🌙' : '☀️'}</Text>
          </Pressable>
        </View>

        <View style={styles.grid}>
          {herramientas.map((h) => (
            <Pressable
              key={h.id}
              onPress={() => router.push(h.ruta as any)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: colores.bgCard,
                  borderColor: colores.border,
                },
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text style={styles.cardEmoji}>{h.emoji}</Text>
              <Text style={[styles.cardTitulo, { color: colores.text }]}>
                {h.nombre}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 24 },
  header: { alignItems: 'center', marginBottom: 32, marginTop: 16 },
  emoji: { fontSize: 60, marginBottom: 12 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  subtitulo: { fontSize: 14, textAlign: 'center', paddingHorizontal: 16 },
  temaBtn: {
    marginTop: 16,
    padding: 10,
    borderRadius: 50,
    borderWidth: 1.5,
  },
  temaIcono: { fontSize: 22 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 12,
  },
  cardEmoji: { fontSize: 40, marginBottom: 8 },
  cardTitulo: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
});