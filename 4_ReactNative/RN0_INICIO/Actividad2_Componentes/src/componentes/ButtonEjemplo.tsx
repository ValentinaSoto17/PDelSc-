import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ButtonEjemplo() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔘 Button</Text>
      <Text style={styles.desc}>
        Botón nativo. Simple pero con estilos limitados.
      </Text>

      <Text style={styles.resultado}>Clicks: {contador}</Text>

      <Button
        title="Presioname"
        onPress={() => setContador(contador + 1)}
        color="#c7b8e8"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  resultado: { color: '#fff', fontSize: 16, marginBottom: 12 },
});