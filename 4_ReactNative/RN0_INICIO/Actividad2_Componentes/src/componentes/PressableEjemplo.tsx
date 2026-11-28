import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function PressableEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👆 Pressable</Text>
      <Text style={styles.desc}>
        Botón personalizable. Detecta cuando lo presionás y podés cambiar estilos.
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.boton,
          pressed && styles.botonPresionado,
        ]}
      >
        <Text style={styles.botonTexto}>
          ¡Presioname! (se achica al presionar)
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  boton: {
    backgroundColor: '#b8e8d4',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonPresionado: {
    backgroundColor: '#8ac8b0',
    transform: [{ scale: 0.97 }],
  },
  botonTexto: { color: '#222', fontWeight: '600', fontSize: 15 },
});