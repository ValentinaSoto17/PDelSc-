import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import Input from '../components/Input';
import Mensaje from '../components/Mensaje';
import { loginRequest } from '../services/api';
import { useTheme } from '../context/ThemeContext';

export default function LoginScreen() {
  const router = useRouter();
  const { tema, toggleTema, colores } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  const validar = (): boolean => {
    let valido = true;
    setErrorEmail('');
    setErrorPassword('');
    setError('');

    if (!email.trim()) {
      setErrorEmail('El email es obligatorio');
      valido = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorEmail('Email inválido');
      valido = false;
    }

    if (!password) {
      setErrorPassword('La contraseña es obligatoria');
      valido = false;
    } else if (password.length < 4) {
      setErrorPassword('Mínimo 4 caracteres');
      valido = false;
    }

    return valido;
  };

  const handleLogin = async () => {
    if (!validar()) return;

    setCargando(true);
    setError('');

    const res = await loginRequest(email, password);

    setCargando(false);

    if (res.existe && res.usuario) {
      // Navegamos a bienvenida pasando los datos por params
      router.push({
        pathname: '/bienvenida',
        params: {
          nombre: res.usuario.nombre,
          email: res.usuario.email,
          id: String(res.usuario.id),
        },
      });
    } else {
      setError(res.error || 'Credenciales inválidas');
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colores.bg }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Botón de tema arriba a la derecha */}
          <View style={styles.topBar}>
            <Pressable
              onPress={toggleTema}
              style={[styles.temaBtn, { borderColor: colores.border }]}
            >
              <Text style={styles.temaIcono}>{tema === 'light' ? '🌙' : '☀️'}</Text>
            </Pressable>
          </View>

          <View style={styles.header}>
            <Text style={styles.emoji}>🔐</Text>
            <Text style={[styles.titulo, { color: colores.text }]}>
              Iniciar sesión
            </Text>
            <Text style={[styles.subtitulo, { color: colores.textMuted }]}>
              RN1 — Login con React Native
            </Text>
          </View>

          <View
            style={[
              styles.form,
              { backgroundColor: colores.bgCard, borderColor: colores.border },
            ]}
          >
            <Mensaje tipo="error">{error}</Mensaje>

            <Input
              label="Email"
              placeholder="valen@test.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errorEmail}
              colores={colores}
            />

            <Input
              label="Contraseña"
              placeholder="••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={errorPassword}
              colores={colores}
            />

            <Pressable
              onPress={handleLogin}
              disabled={cargando}
              style={({ pressed }) => [
                styles.boton,
                { backgroundColor: colores.primary },
                pressed && { opacity: 0.8 },
                cargando && { opacity: 0.6 },
              ]}
            >
              {cargando ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.botonTexto}>Ingresar</Text>
              )}
            </Pressable>

            <Text style={[styles.pie, { color: colores.textMuted }]}>
              Usuarios de prueba:
            </Text>
            <Text style={[styles.pieChico, { color: colores.textMuted }]}>
              valen@test.com · admin@test.com · demo@test.com
            </Text>
            <Text style={[styles.pieChico, { color: colores.textMuted }]}>
              (contraseñas: 123456 / 1234)
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  topBar: { alignItems: 'flex-end', marginBottom: 8 },
  temaBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  temaIcono: { fontSize: 20 },
  header: { alignItems: 'center', marginBottom: 32 },
  emoji: { fontSize: 56, marginBottom: 8 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  subtitulo: { fontSize: 14, textAlign: 'center' },
  form: {
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  boton: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
  pie: { textAlign: 'center', fontSize: 13, marginTop: 16, fontWeight: '600' },
  pieChico: { textAlign: 'center', fontSize: 12, marginTop: 4 },
});