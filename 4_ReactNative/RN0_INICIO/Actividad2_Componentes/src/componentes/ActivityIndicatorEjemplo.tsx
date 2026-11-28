import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function ActivityIndicatorEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⏳ ActivityIndicator</Text>
      <Text style={styles.desc}>
        Spinner de carga. Se usa mientras la app espera datos.
      </Text>

      <View style={styles.fila}>
        <ActivityIndicator size="small" color="#c7b8e8" />
        <Text style={styles.label}>Pequeño</Text>
      </View>

      <View style={styles.fila}>
        <ActivityIndicator size="large" color="#b8e8d4" />
        <Text style={styles.label}>Grande</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  label: { color: '#fff', fontSize: 15 },
});