import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput} from 'react-native';
import { KATEGORIER } from './src/data/kategorier';
import { OKTER } from './src/data/okter';
import { HUNDER } from './src/data/hunder';
import { useState } from 'react';


export default function App() {

  const [okter, setOkter] = useState(OKTER);
  const [varighet, setVarighet] = useState("");
  const [valgtHund, setValgtHund] = useState("");
  const [valgtKategori, setValgtKategori] = useState("");
  

  function leggTilOkt(){
    const nyOkt = {
      id: Date.now(),
      hundId: valgtHund,
      kategoriId: valgtKategori,
      dato: new Date().toISOString().slice(0, 10),
      varighetMin: Number(varighet),
  };

  setOkter([...okter, nyOkt]);

}

  return (
  <View style={styles.container}>

    <Text>Hund</Text>
    {HUNDER.map((h) => (
      <Button key={h.id} title={h.navn} onPress={() => setValgtHund(h.id)} />
    ))}

    <Text>Aktivitet</Text>
    {KATEGORIER.map((k) => (
      <Button key={k.id} title={k.navn} onPress={() => setValgtKategori(k.id)} />
    ))}

    <Text>Varighet</Text>
    <TextInput value={varighet} onChangeText={setVarighet} placeholder="Minutter" />

    <Button
      title="Legg til økt"
      onPress={leggTilOkt}
      disabled={valgtHund === "" || valgtKategori === ""}
    />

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

