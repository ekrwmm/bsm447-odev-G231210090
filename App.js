// Pop Rafı · BSM447 Dönem Ödevi
// K26 Albüm Rafı · d) Pop · Ek kural 2: A→Z / Z→A sıralama
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import ListeEkrani from './screens/ListeEkrani';

export default function App() {
  return (
    <View style={styles.container}>
      <ListeEkrani />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 48, // navigasyon gelene kadar üst çentikten uzak dursun
    backgroundColor: '#f8fafc',
  },
});
