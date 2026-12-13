import { useEffect, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { kayitlariGetir } from '../depolama';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekme her açıldığında true olur; böylece Detay'da yapılan değişiklik hemen görünür
  const isFocused = useIsFocused();

  useEffect(() => {
    const yukle = async () => {
      const liste = await kayitlariGetir(); // telefondan oku (uygulama kapansa da durur)
      setKayitlar(liste);
    };
    if (isFocused) {
      yukle();
    }
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <FlatList
        data={kayitlar}
        keyExtractor={(item) => String(item.collectionId)}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => navigation.navigate('Detay', { album: item })}>
            <Image source={{ uri: item.artworkUrl100 }} style={styles.cover} />
            <View style={styles.rowText}>
              <Text style={styles.name}>{item.collectionName}</Text>
              <Text style={styles.detail}>{item.artistName}</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Henüz kayıt yok.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  cover: {
    width: 56,
    height: 56,
    borderRadius: 6,
    backgroundColor: '#e2e8f0',
  },
  rowText: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  detail: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
  },
});
