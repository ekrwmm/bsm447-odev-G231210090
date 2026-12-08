import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

// Varyant d) Pop · veri uygulama açılırken bu adresten çekilir
const API_URL = 'https://itunes.apple.com/search?limit=25&term=pop&entity=album';

export default function ListeEkrani() {
  // 1. DURUM (STATE)
  const [albums, setAlbums] = useState([]);       // API'den gelen albümler
  const [loading, setLoading] = useState(true);   // yükleniyor mu?
  const [error, setError] = useState(null);       // hata mesajı
  const [search, setSearch] = useState('');       // arama kutusundaki metin

  // 2. VERİYİ ÇEK
  const loadAlbums = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const json = await response.json();
      setAlbums(json.results); // iTunes listeyi "results" dizisinde verir
    } catch (e) {
      console.log(e);
      setError('Albümler yüklenemedi. İnterneti kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  // Ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    loadAlbums();
  }, []);

  // 3. ARAMA: büyük/küçük harfe duyarsız (ikisini de küçük harfe çeviriyoruz)
  const aranan = search.toLowerCase();
  const filtered = albums.filter((item) =>
    item.collectionName.toLowerCase().includes(aranan)
  );

  // 4. EKRAN
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Albüm ara..."
        value={search}
        onChangeText={setSearch}
      />

      {loading && <ActivityIndicator size="large" color="#db2777" style={styles.loader} />}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retry} onPress={loadAlbums}>
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={filtered}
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
      )}
    </View>
  );
}

// 5. STİLLER
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  search: {
    height: 44,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  loader: {
    marginTop: 40,
  },
  errorBox: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    color: '#b91c1c',
    textAlign: 'center',
  },
  retry: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#b91c1c',
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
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
