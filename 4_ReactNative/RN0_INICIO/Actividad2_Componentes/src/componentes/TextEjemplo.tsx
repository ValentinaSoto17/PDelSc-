import { StyleSheet, Text, View } from 'react-native';

export default function TextEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Text</Text>
      <Text style={styles.desc}>
        Muestra texto en pantalla. Es como &quot;p&quot; o &quot;span&quot; en HTML.
      </Text>
      <Text style={styles.normal}>Texto normal</Text>
      <Text style={styles.bold}>Texto en negrita</Text>
      <Text style={styles.italic}>Texto en itálica</Text>
      <Text style={styles.colored}>Texto con color</Text>
      <Text style={styles.big}>Texto grande</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  normal: { color: '#fff', fontSize: 15, marginBottom: 4 },
  bold: { color: '#fff', fontSize: 15, fontWeight: 'bold', marginBottom: 4 },
  italic: { color: '#fff', fontSize: 15, fontStyle: 'italic', marginBottom: 4 },
  colored: { color: '#c7b8e8', fontSize: 15, marginBottom: 4 },
  big: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});