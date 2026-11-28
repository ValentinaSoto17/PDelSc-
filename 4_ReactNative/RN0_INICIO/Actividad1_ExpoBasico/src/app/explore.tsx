import { useWindowDimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const { width } = useWindowDimensions();

  // Detectar tamaño
  const isSmall = width < 360;
  const isLarge = width > 600;

  // Tamaños responsivos
  const headerSize = isSmall ? 24 : isLarge ? 44 : 32;
  const padding = isSmall ? 16 : isLarge ? 48 : 24;
  const cardPadding = isSmall ? 14 : isLarge ? 24 : 18;
  const emojiSize = isSmall ? 28 : isLarge ? 44 : 32;

  const datos = [
    { emoji: '⚛️', titulo: 'React Native', texto: 'Framework para apps móviles' },
    { emoji: '📱', titulo: 'Expo', texto: 'Herramienta para desarrollar fácil' },
    { emoji: '🎨', titulo: 'Estilos', texto: 'StyleSheet para diseñar' },
    { emoji: '🚀', titulo: 'Tabs', texto: 'Navegación entre pantallas' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { padding }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.header, { fontSize: headerSize }]}> Explorar</Text>
        <Text style={styles.subheader}>Datos sobre React Native y Expo</Text>

        {datos.map((item, index) => (
          <View
            key={index}
            style={[
              styles.card,
              { padding: cardPadding },
              isLarge && styles.cardLarge,
            ]}
          >
            <Text style={[styles.cardEmoji, { fontSize: emojiSize }]}>
              {item.emoji}
            </Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardTexto}>{item.texto}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subheader: {
    fontSize: 15,
    color: '#a0a0c0',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#2a2a45',
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a5a',
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  cardLarge: {
    paddingVertical: 20,
  },
  cardEmoji: {
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: 17,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  cardTexto: {
    fontSize: 13,
    color: '#a0a0c0',
  },
});