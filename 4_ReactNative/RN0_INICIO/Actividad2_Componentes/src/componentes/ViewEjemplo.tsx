import { StyleSheet, Text, View } from 'react-native';

export default function ViewEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 View</Text>
      <Text style={styles.desc}>
        Contenedor básico. Es como un &quot;div&quot; en HTML.
      </Text>
      <View style={styles.caja1}>
        <Text style={styles.cajaTexto}>Soy una View</Text>
      </View>
      <View style={styles.caja2}>
        <Text style={styles.cajaTexto}>Soy otra View</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  caja1: {
    backgroundColor: '#c7b8e8',
    padding: 20,
    borderRadius: 10,
    marginBottom: 8,
  },
  caja2: {
    backgroundColor: '#b8e8d4',
    padding: 20,
    borderRadius: 10,
  },
  cajaTexto: { color: '#222', fontWeight: '600', textAlign: 'center' },
});