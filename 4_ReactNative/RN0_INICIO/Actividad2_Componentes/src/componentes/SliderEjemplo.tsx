import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SliderEjemplo() {
  const [valor, setValor] = useState(50);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎚️ Slider</Text>
      <Text style={styles.desc}>
        Barra deslizante para elegir un valor entre un mínimo y un máximo.
      </Text>

      <Text style={styles.valor}>Valor: {Math.round(valor)}</Text>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={100}
        value={valor}
        onValueChange={setValor}
        minimumTrackTintColor="#c7b8e8"
        maximumTrackTintColor="#555"
        thumbTintColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  valor: { color: '#fff', fontSize: 16, marginBottom: 8, fontWeight: '600' },
  slider: { width: '100%', height: 40 },
});