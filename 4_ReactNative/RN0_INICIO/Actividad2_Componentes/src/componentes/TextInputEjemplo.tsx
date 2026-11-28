import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function TextInputEjemplo() {
  const [texto, setTexto] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⌨️ TextInput</Text>
      <Text style={styles.desc}>
        Campo de entrada de texto. Es como &quot;input&quot; en HTML.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Escribí algo..."
        placeholderTextColor="#888"
        value={texto}
        onChangeText={setTexto}
      />

      <Text style={styles.resultado}>
        Escribiste: <Text style={styles.valor}>{texto || '(nada)'}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  input: {
    backgroundColor: '#2a2a45',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3a3a5a',
    fontSize: 15,
    marginBottom: 12,
  },
  resultado: { color: '#fff', fontSize: 14 },
  valor: { color: '#c7b8e8', fontWeight: 'bold' },
});