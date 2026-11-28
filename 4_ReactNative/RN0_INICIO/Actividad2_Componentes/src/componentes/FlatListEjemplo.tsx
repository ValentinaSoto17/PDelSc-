import { StyleSheet, Text, View } from 'react-native';

export default function FlatListEjemplo() {
  const personas = [
    { id: '1', nombre: 'Valentina' },
    { id: '2', nombre: 'Juan' },
    { id: '3', nombre: 'María' },
    { id: '4', nombre: 'Lucas' },
    { id: '5', nombre: 'Sofía' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 FlatList</Text>
      <Text style={styles.desc}>
        Lista optimizada para muchos elementos. Acá simulamos su comportamiento con un map (para evitar warnings por estar dentro de otro ScrollView).
      </Text>

      <View style={styles.lista}>
        {personas.map((persona) => (
          <View key={persona.id} style={styles.item}>
            <Text style={styles.itemTexto}>{persona.nombre}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  lista: { gap: 8 },
  item: {
    backgroundColor: '#b8e8d4',
    padding: 14,
    borderRadius: 8,
  },
  itemTexto: { color: '#222', fontWeight: '600', textAlign: 'center' },
});