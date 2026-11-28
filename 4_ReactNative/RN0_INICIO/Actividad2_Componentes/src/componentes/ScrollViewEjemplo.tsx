import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ScrollViewEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📜 ScrollView</Text>
      <Text style={styles.desc}>
        Permite scroll vertical u horizontal. El contenido de abajo se puede scrollear:
      </Text>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <View key={n} style={styles.item}>
            <Text style={styles.itemTexto}>Item #{n}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  scroll: {
    height: 200,
    backgroundColor: '#2a2a45',
    borderRadius: 10,
    padding: 8,
  },
  scrollContent: { gap: 8 },
  item: {
    backgroundColor: '#c7b8e8',
    padding: 14,
    borderRadius: 8,
  },
  itemTexto: { color: '#222', fontWeight: '600', textAlign: 'center' },
});