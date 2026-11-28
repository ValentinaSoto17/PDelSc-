import { StyleSheet, Text, View } from 'react-native';

interface MensajeProps {
  tipo?: 'error' | 'info' | 'success';
  children?: string;
}

export default function Mensaje({ tipo = 'info', children }: MensajeProps) {
  if (!children) return null;

  const estilosPorTipo = {
    error: { bg: '#ffe0e0', border: '#e74c3c', texto: '#b00020' },
    success: { bg: '#e0ffe0', border: '#27ae60', texto: '#0a7a0a' },
    info: { bg: '#e0f0ff', border: '#4a6fa5', texto: '#0a4a8a' },
  };

  const estilo = estilosPorTipo[tipo];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: estilo.bg, borderColor: estilo.border },
      ]}
    >
      <Text style={[styles.texto, { color: estilo.texto }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginVertical: 8,
  },
  texto: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});