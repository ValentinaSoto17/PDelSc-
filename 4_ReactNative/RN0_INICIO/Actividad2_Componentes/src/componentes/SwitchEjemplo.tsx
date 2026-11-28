import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

export default function SwitchEjemplo() {
  const [activado, setActivado] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔘 Switch</Text>
      <Text style={styles.desc}>
        Interruptor de encendido/apagado. Como un toggle.
      </Text>

      <View style={styles.fila}>
        <Text style={styles.label}>Modo oscuro:</Text>
        <Switch
          value={activado}
          onValueChange={setActivado}
          trackColor={{ false: '#555', true: '#c7b8e8' }}
          thumbColor={activado ? '#fff' : '#f4f3f4'}
        />
      </View>

      <Text style={styles.estado}>
        Estado: {activado ? '🟢 Activado' : '🔴 Desactivado'}
      </Text>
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
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: { color: '#fff', fontSize: 16 },
  estado: { color: '#fff', fontSize: 14 },
});