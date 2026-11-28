import { Image, StyleSheet, Text, View } from 'react-native';

export default function ImageEjemplo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🖼️ Image</Text>
      <Text style={styles.desc}>
        Muestra imágenes locales o desde internet. Es como &quot;img&quot; en HTML.
      </Text>

      <Text style={styles.label}>Imagen desde internet:</Text>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.imagen}
      />

      <Text style={styles.label}>Imagen local:</Text>
      <Image
        source={require('@/assets/images/react-logo.png')}
        style={styles.imagen}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  desc: { fontSize: 13, color: '#aaa', marginBottom: 12 },
  label: { color: '#fff', fontSize: 14, marginBottom: 6, marginTop: 8 },
  imagen: { width: 100, height: 100, marginBottom: 8 },
});