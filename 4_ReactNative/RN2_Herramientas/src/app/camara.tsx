import { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function CamaraScreen() {
  const router = useRouter();
  const { colores } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [foto, setFoto] = useState<string | null>(null);
  const cameraRef = useRef<any>(null);

  if (!permission) {
    return <View style={styles.container}><Text>Cargando...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          Necesitamos permiso para usar la cámara
        </Text>
        <Pressable onPress={requestPermission} style={styles.boton}>
          <Text style={styles.botonTexto}>Dar permiso</Text>
        </Pressable>
      </View>
    );
  }

  const tomarFoto = async () => {
    if (cameraRef.current) {
      const fotoTomada = await cameraRef.current.takePictureAsync();
      setFoto(fotoTomada.uri);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colores.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backTexto, { color: colores.primary }]}>← Volver</Text>
        </Pressable>
        <Text style={[styles.titulo, { color: colores.text }]}>Cámara</Text>
      </View>

      {foto ? (
        <View style={styles.fotoContainer}>
          <Image source={{ uri: foto }} style={styles.foto} />
          <Pressable
            onPress={() => setFoto(null)}
            style={[styles.boton, { backgroundColor: colores.primary }]}
          >
            <Text style={styles.botonTexto}>Tomar otra</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.cameraContainer}>
          <CameraView style={styles.camera} ref={cameraRef} facing="back" />
          <Pressable
            onPress={tomarFoto}
            style={[styles.botonCaptura, { backgroundColor: colores.primary }]}
          >
            <Text style={styles.botonCapturaTexto}>📸 Tomar foto</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  header: { marginBottom: 20 },
  backBtn: { marginBottom: 12 },
  backTexto: { fontSize: 16, fontWeight: '600' },
  titulo: { fontSize: 28, fontWeight: 'bold' },
  cameraContainer: { flex: 1, justifyContent: 'space-between' },
  camera: { flex: 1, borderRadius: 16, overflow: 'hidden' },
  botonCaptura: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  botonCapturaTexto: { color: '#fff', fontSize: 18, fontWeight: '700' },
  fotoContainer: { flex: 1, gap: 16 },
  foto: { flex: 1, borderRadius: 16, resizeMode: 'cover' },
  boton: { padding: 16, borderRadius: 10, alignItems: 'center' },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
  permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  permissionText: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
});