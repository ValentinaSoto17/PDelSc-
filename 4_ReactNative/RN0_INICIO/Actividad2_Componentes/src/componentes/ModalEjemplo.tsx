import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ModalEjemplo() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🪟 Modal</Text>
      <Text style={styles.desc}>
        Ventana emergente sobre la pantalla actual.
      </Text>

      <Pressable style={styles.boton} onPress={() => setVisible(true)}>
        <Text style={styles.botonTexto}>Abrir Modal</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitulo}>¡Hola desde el Modal!</Text>
            <Text style={styles.modalTexto}>
              Esto es una ventana emergente 🎉
            </Text>
            <Pressable
              style={styles.modalBoton}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.modalBotonTexto}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  boton: {
    backgroundColor: '#c7b8e8',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: { color: '#222', fontWeight: '600' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  modalTitulo: { fontSize: 20, fontWeight: 'bold', color: '#222', marginBottom: 8 },
  modalTexto: { fontSize: 14, color: '#666', marginBottom: 20, textAlign: 'center' },
  modalBoton: {
    backgroundColor: '#c7b8e8',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalBotonTexto: { color: '#222', fontWeight: '600' },
});