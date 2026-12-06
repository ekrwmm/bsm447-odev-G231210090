import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

// Varyant d) Pop · veri uygulama açılırken bu adresten çekilir
const API_URL = 'https://itunes.apple.com/search?limit=25&term=pop&entity=album';

export default function ListeEkrani() {
  // 1. DURUM (STATE)
  const [albums, setAlbums] = useState([]); // API'den gelen albümler

  // 2. VERİYİ ÇEK
  const loadAlbums = async () => {
    const response = await fetch(API_URL);
    const json = await response.json();
    setAlbums(json.results); // iTunes listeyi "results" dizisinde verir
  };

  // Ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    loadAlbums();
  }, []);

  // 3. EKRAN
  return (
    <View style={styles.container}>
      <FlatList
        data={albums}
        keyExtractor={(item) => String(item.collectionId)} // anahtar: collectionId
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.artworkUrl100 }} style={styles.cover} />
            <View style={styles.rowText}>
              <Text style={styles.name}>{item.collectionName}</Text>
              <Text style={styles.detail}>{item.artistName}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// 4. STİLLER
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
});
