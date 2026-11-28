import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ViewEjemplo from '@/componentes/ViewEjemplo';
import TextEjemplo from '@/componentes/TextEjemplo';
import ImageEjemplo from '@/componentes/ImageEjemplo';
import TextInputEjemplo from '@/componentes/TextInputEjemplo';
import ButtonEjemplo from '@/componentes/ButtonEjemplo';
import PressableEjemplo from '@/componentes/PressableEjemplo';
import TouchableOpacityEjemplo from '@/componentes/TouchableOpacityEjemplo';
import SwitchEjemplo from '@/componentes/SwitchEjemplo';
import SliderEjemplo from '@/componentes/SliderEjemplo';
import ActivityIndicatorEjemplo from '@/componentes/ActivityIndicatorEjemplo';
import ScrollViewEjemplo from '@/componentes/ScrollViewEjemplo';
import FlatListEjemplo from '@/componentes/FlatListEjemplo';
import ModalEjemplo from '@/componentes/ModalEjemplo';
import SafeAreaViewEjemplo from '@/componentes/SafeAreaViewEjemplo';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.emoji}>📱</Text>
          <Text style={styles.titulo}>Componentes de React Native</Text>
          <Text style={styles.subtitulo}>
            Ejemplos funcionales de los componentes nativos
          </Text>
        </View>

        <ViewEjemplo />
        <TextEjemplo />
        <ImageEjemplo />
        <TextInputEjemplo />
        <ButtonEjemplo />
        <PressableEjemplo />
        <TouchableOpacityEjemplo />
        <SwitchEjemplo />
        <SliderEjemplo />
        <ActivityIndicatorEjemplo />
        <ScrollViewEjemplo />
        <FlatListEjemplo />
        <ModalEjemplo />
        <SafeAreaViewEjemplo />

        <Text style={styles.footer}>Fin de los componentes 🎉</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1a1a2e' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingTop: 80,  paddingBottom: 40},
  header: { alignItems: 'center', marginBottom: 32, marginTop: 16 },
  emoji: { fontSize: 60, marginBottom: 12 },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: '#a0a0c0',
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: '#a0a0c0',
    fontSize: 14,
    marginTop: 24,
  },
});