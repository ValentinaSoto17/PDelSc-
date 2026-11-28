import { useWindowDimensions, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();

  // Detectar tamaño de pantalla
  const isSmall = width < 360;
  const isLarge = width > 600;

  // Tamaños responsivos
  const emojiSize = isSmall ? 60 : isLarge ? 120 : 80;
  const tituloSize = isSmall ? 28 : isLarge ? 56 : 40;
  const subtituloSize = isSmall ? 14 : isLarge ? 20 : 16;
  const padding = isSmall ? 16 : isLarge ? 48 : 24;
  const maxWidth = isLarge ? 500 : '100%';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { padding }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, { maxWidth }]}>
          <Text style={[styles.title, { fontSize: tituloSize }]}>¡Hola Mundo!</Text>
          <Text style={[styles.subtitle, { fontSize: subtituloSize }]}>
            Mi primera app con Expo + React Native
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Actividad 1</Text>
            <Text style={styles.cardText}>Primer proyecto en React Native con Expo</Text>
          </View>

          <Text style={styles.deviceInfo}>
             {width.toFixed(0)} × {height.toFixed(0)} px · {Platform.OS}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0e6ff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    color: '#4a2d7a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#7a5ca8',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4a2d7a',
    marginBottom: 6,
    textAlign: 'center',
  },
  cardText: {
    fontSize: 14,
    color: '#7a5ca8',
    textAlign: 'center',
  },
  deviceInfo: {
    fontSize: 12,
    color: '#7a5ca8',
    opacity: 0.6,
    textAlign: 'center',
    marginTop: 8,
  },
});