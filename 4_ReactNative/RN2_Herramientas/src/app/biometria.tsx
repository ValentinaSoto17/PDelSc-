import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function BiometriaScreen() {
  const router = useRouter();
  const { colores } = useTheme();
  const [disponible, setDisponible] = useState(false);
  const [tipo, setTipo] = useState('');
  const [estado, setEstado] = useState('');

  useEffect(() => {
    verificarSoporte();
  }, []);

  const verificarSoporte = async () => {
    const tieneHardware = await LocalAuthentication.hasHardwareAsync();
    const tieneBiometria = await LocalAuthentication.isEnrolledAsync();

    if (tieneHardware && tieneBiometria) {
      setDisponible(true);
      const tipos = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (tipos.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        setTipo('Face ID / Reconocimiento facial');
      } else if (tipos.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        setTipo('Huella digital');
      } else {
        setTipo('Biometría disponible');
      }
    } else {
      setDisponible(false);
      setTipo('No disponible');
    }
  };

  const autenticar = async () => {
    setEstado('');
    try {
      const resultado = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Verificá tu identidad',
        fallbackLabel: 'Usar contraseña',
      });

      if (resultado.success) {
        setEstado(' Autenticación exitosa');
      } else {
        setEstado(' Autenticación fallida o cancelada');
      }
    } catch (e) {
      setEstado(' Error en la autenticación');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colores.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backTexto, { color: colores.primary }]}>← Volver</Text>
        </Pressable>
        <Text style={[styles.titulo, { color: colores.text }]}>Biometría</Text>
      </View>

      <View style={styles.center}>
        <Text style={styles.emoji}>🔐</Text>

        <View style={[styles.infoBox, { backgroundColor: colores.bgCard, borderColor: colores.border }]}>
          <Text style={[styles.infoLabel, { color: colores.textMuted }]}>Método:</Text>
          <Text style={[styles.infoValor, { color: colores.text }]}>{tipo}</Text>
        </View>

        {!disponible && (
          <Text style={[styles.error, { color: colores.error }]}>
            Tu celular no tiene biometría configurada. Configurala en los ajustes del sistema.
          </Text>
        )}

        {estado ? (
          <Text style={[styles.estado, { color: estado.startsWith('✅') ? colores.success : colores.error }]}>
            {estado}
          </Text>
        ) : null}

        <Pressable
          onPress={autenticar}
          disabled={!disponible}
          style={[
            styles.boton,
            { backgroundColor: disponible ? colores.primary : colores.border },
          ]}
        >
          <Text style={styles.botonTexto}>
            {disponible ? ' Autenticar' : 'No disponible'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  header: { marginBottom: 20 },
  backBtn: { marginBottom: 12 },
  backTexto: { fontSize: 16, fontWeight: '600' },
  titulo: { fontSize: 28, fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 },
  emoji: { fontSize: 80 },
  infoBox: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    width: '100%',
    alignItems: 'center',
  },
  infoLabel: { fontSize: 14, marginBottom: 6 },
  infoValor: { fontSize: 16, fontWeight: '600' },
  estado: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  error: { fontSize: 14, textAlign: 'center', paddingHorizontal: 20 },
  boton: { padding: 18, borderRadius: 12, width: '100%', alignItems: 'center' },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
});