// Pop Rafı · BSM447 Dönem Ödevi
// K26 Albüm Rafı · d) Pop · Ek kural 2: A→Z / Z→A sıralama
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';

// Üst üste açılan ekranlar için Stack navigator
const Stack = createNativeStackNavigator();

// ANA UYGULAMA: Liste ilk ekran, Detay onun üstünde açılır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Liste" component={ListeEkrani} options={{ title: 'Pop Albümler' }} />
        <Stack.Screen name="Detay" component={DetayEkrani} options={{ title: 'Albüm Detayı' }} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
