import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SafeAreaViewEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 SafeAreaView</Text>
      <Text style={styles.desc}>
        Área segura del dispositivo. Evita que el contenido se superponga con el notch, la barra de estado o los bordes.
      </Text>

      <SafeAreaView style={styles.safe} edges={['top']}>
        <Text style={styles.safeTexto}>
          Contenido dentro de SafeAreaView
        </Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  safe: {
    backgroundColor: '#b8e8d4',
    padding: 20,
    borderRadius: 10,
  },
  safeTexto: { color: '#222', fontWeight: '600', textAlign: 'center' },
});