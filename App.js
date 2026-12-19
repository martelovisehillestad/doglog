import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { KATEGORIER } from './src/data/kategorier';
import { OKTER } from './src/data/okter';
import { HUNDER } from './src/data/hunder';

export default function App() {
  return (
   <View style={styles.container}>
    {OKTER.map((okt) => {
      const hund = HUNDER.find((h) => h.id === okt.hundId);
      const kategori = KATEGORIER.find((k) => k.id === okt.kategoriId);

      return (
      <View key={okt.id}>
        <Text>{hund.navn}, {kategori.navn}, {okt.dato}, {okt.varighetMin} minutter</Text>
      </View>
    );
  })}
   </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
;
