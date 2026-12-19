import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { KATEGORIER } from './src/data/kategorier';
import { OKTER } from './src/data/okter';
import { HUNDER } from './src/data/hunder';
import { useState } from 'react';


export default function App() {

  const [okter, setOkter] = useState(OKTER);
  function leggTilOkt(){
    const nyOkt = {
      id: Date.now(),
      hundId: "alma",
      kategoriId: "tur",
      dato: "2026-12-19",
      varighetMin: 30
  };

  setOkter([...okter, nyOkt]);

}

  return (
   <View style={styles.container}>
    <Button title="Legg til økt" onPress={leggTilOkt} />
    {okter.map((okt) => {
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

