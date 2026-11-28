import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function QrScreen() {
  const router = useRouter();
  const { colores } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [codigo, setCodigo] = useState<string | null>(null);
  const [escaneando, setEscaneando] = useState(true);

  if (!permission) {
    return <View style={styles.container}><Text>Cargando...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          Necesitamos permiso para usar la cámara
        </Text>
        <Pressable onPress={requestPermission} style={[styles.boton, { backgroundColor: colores.primary }]}>
          <Text style={styles.botonTexto}>Dar permiso</Text>
        </Pressable>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (!escaneando) return;
    setEscaneando(false);
    setCodigo(data);
  };

  return (
    <View style={[styles.container, { backgroundColor: colores.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backTexto, { color: colores.primary }]}>← Volver</Text>
        </Pressable>
        <Text style={[styles.titulo, { color: colores.text }]}>Lector QR</Text>
      </View>

      {codigo ? (
        <View style={styles.resultadoBox}>
          <Text style={[styles.resultadoTitulo, { color: colores.text }]}>
             Código detectado:
          </Text>
          <Text style={[styles.resultadoTexto, { color: colores.textMuted }]}>
            {codigo}
          </Text>
          <Pressable
            onPress={() => {
              setCodigo(null);
              setEscaneando(true);
            }}
            style={[styles.boton, { backgroundColor: colores.primary, marginTop: 20 }]}
          >
            <Text style={styles.botonTexto}>Escanear otro</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.cameraContainer}>
          <CameraView
            style={styles.camera}
            facing="back"
            barcodeScannerSettings={{
              barcodeTypes: ['qr', 'ean13', 'ean8', 'code128', 'code39'],
            }}
            onBarcodeScanned={escaneando ? handleBarCodeScanned : undefined}
          />
          <Text style={[styles.instruccion, { color: colores.textMuted }]}>
            Apuntá la cámara al código QR
          </Text>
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
  cameraContainer: { flex: 1 },
  camera: { flex: 1, borderRadius: 16, overflow: 'hidden' },
  instruccion: { textAlign: 'center', marginTop: 16, fontSize: 14 },
  resultadoBox: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#e0ffe0',
  },
  resultadoTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  resultadoTexto: { fontSize: 16, lineHeight: 24 },
  boton: { padding: 16, borderRadius: 10, alignItems: 'center' },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
  permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  permissionText: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
});