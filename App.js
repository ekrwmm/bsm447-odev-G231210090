// Pop Rafı · BSM447 Dönem Ödevi
// K26 Albüm Rafı · d) Pop · Ek kural 2: A→Z / Z→A sıralama
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

// İki navigator oluşturuyoruz: biri alt sekmeler, biri üst üste açılan ekranlar için
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ALT SEKMELER: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Her sekmenin simgesi: seçiliyse dolu, değilse boş (outline) simge
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Liste') {
            iconName = focused ? 'albums' : 'albums-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'heart' : 'heart-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#db2777',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Liste" component={ListeEkrani} options={{ title: 'Pop Albümler' }} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// ANA UYGULAMA: Stack en dışta; sekmeler ilk ekran, Detay onların üstünde açılır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Sekmelerin kendi başlığı var, Stack başlığını gizliyoruz */}
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetayEkrani} options={{ title: 'Albüm Detayı' }} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
