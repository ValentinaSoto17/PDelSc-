import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TouchableOpacityEjemplo() {
  const [presionado, setPresionado] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👋 TouchableOpacity</Text>
      <Text style={styles.desc}>
        Similar a Pressable, pero al presionarlo reduce la opacidad (más transparente).
      </Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => setPresionado(!presionado)}
        activeOpacity={0.4}
      >
        <Text style={styles.botonTexto}>
          {presionado ? '✅ ¡Lo presionaste!' : 'Presioname'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  boton: {
    backgroundColor: '#f5c9a8',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: { color: '#222', fontWeight: '600', fontSize: 15 },
});