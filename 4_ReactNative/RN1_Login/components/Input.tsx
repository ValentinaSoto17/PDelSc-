import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  colores?: any;
}

export default function Input({ label, error, colores, ...props }: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colores?.textMuted || '#666' }]}>
        {label}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colores?.input || '#fff',
            color: colores?.text || '#222',
            borderColor: error ? '#e74c3c' : colores?.border || '#e0e0e0',
          },
        ]}
        placeholderTextColor={colores?.textMuted || '#999'}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
  },
  input: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1.5,
    fontSize: 15,
  },
  error: {
    color: '#e74c3c',
    fontSize: 13,
    marginTop: 4,
  },
});