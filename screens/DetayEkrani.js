import { Image, ScrollView, StyleSheet, Text } from 'react-native';

export default function DetayEkrani({ route }) {
  // Listeden gönderilen albüm (navigasyon parametresi)
  const { album } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: album.artworkUrl100 }} style={styles.cover} />
      <Text style={styles.title}>{album.collectionName}</Text>
      <Text style={styles.artist}>{album.artistName}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  cover: {
    width: 300,
    height: 300,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginTop: 16,
  },
  artist: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 4,
  },
});
