import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function BienvenidaScreen() {
  const router = useRouter();
  const { nombre, email, id } = useLocalSearchParams();
  const { tema, toggleTema, colores } = useTheme();

  // Tomamos la primera letra del nombre para el avatar
  const inicial = (nombre as string)?.charAt(0)?.toUpperCase() || '?';

  const handleLogout = () => {
    router.replace('/');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colores.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Botón de tema arriba a la derecha */}
        <View style={styles.topBar}>
          <Pressable
            onPress={toggleTema}
            style={[styles.temaBtn, { borderColor: colores.border }]}
          >
            <Text style={styles.temaIcono}>
              {tema === 'light' ? '🌙' : '☀️'}
            </Text>
          </Pressable>
        </View>

        {/* Card principal */}
        <View style={styles.card}>
          {/* Avatar con inicial */}
          <View style={[styles.avatar, { backgroundColor: colores.primary }]}>
            <Text style={styles.avatarTexto}>{inicial}</Text>
          </View>

          {/* Título */}
          <Text style={[styles.titulo, { color: colores.text }]}>
            ¡Bienvenida/o, {nombre}! 🎉
          </Text>

          <Text style={[styles.subtitulo, { color: colores.textMuted }]}>
            Ingresaste correctamente al sistema
          </Text>

          {/* Datos del usuario (vienen por props/params) */}
          <View
            style={[
              styles.infoBox,
              { backgroundColor: colores.bgAlt, borderColor: colores.border },
            ]}
          >
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colores.textMuted }]}>
                ID
              </Text>
              <Text style={[styles.infoValor, { color: colores.text }]}>
                {id}
              </Text>
            </View>

            <View style={styles.divisor} />

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colores.textMuted }]}>
                Nombre
              </Text>
              <Text style={[styles.infoValor, { color: colores.text }]}>
                {nombre}
              </Text>
            </View>

            <View style={styles.divisor} />

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colores.textMuted }]}>
                Email
              </Text>
              <Text
                style={[styles.infoValor, { color: colores.text }]}
                numberOfLines={1}
              >
                {email}
              </Text>
            </View>
          </View>

          {/* Botón cerrar sesión */}
          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.botonLogout,
              { backgroundColor: colores.error },
              pressed && { opacity: 0.85 },
            ]}
          >
            <Text style={styles.botonLogoutTexto}>Cerrar sesión</Text>
          </Pressable>
        </View>

        <Text style={[styles.footer, { color: colores.textMuted }]}>
          RN1 — Login con React Native · {new Date().getFullYear()}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scrollContent: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  topBar: { alignItems: 'flex-end', marginBottom: 8 },
  temaBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  temaIcono: { fontSize: 20 },
  card: {
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarTexto: {
    color: '#ffffff',
    fontSize: 44,
    fontWeight: 'bold',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 28,
  },
  infoBox: {
    width: '100%',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValor: {
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
  divisor: {
    height: 1,
    backgroundColor: 'rgba(128, 128, 128, 0.15)',
  },
  botonLogout: {
    width: '100%',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonLogoutTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 20,
  },
});