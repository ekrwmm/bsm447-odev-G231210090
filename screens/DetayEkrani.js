import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { kayitlariGetir, kayitlariYaz } from '../depolama';

export default function DetayEkrani({ route }) {
  // Listeden gönderilen albüm (navigasyon parametresi)
  const { album } = route.params;

  // Bu albüm kaydedilmiş mi?
  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca kayıtlara bakıp düğmenin durumunu belirliyoruz
  useEffect(() => {
    const kontrolEt = async () => {
      const liste = await kayitlariGetir();
      setKayitli(liste.some((a) => a.collectionId === album.collectionId));
    };
    kontrolEt();
  }, []);

  // Kaydet / Kaydedilenlerden çıkar
  const kaydetVeyaCikar = async () => {
    const liste = await kayitlariGetir();
    let yeniListe;
    if (kayitli) {
      // Çıkar: bu albüm dışındakileri tut
      yeniListe = liste.filter((a) => a.collectionId !== album.collectionId);
    } else {
      // Kaydet: listeye ekle
      yeniListe = [...liste, album];
    }
    await kayitlariYaz(yeniListe);
    setKayitli(!kayitli);
  };

  // KONUYA ÖZEL BEKLENTİLER
  // Büyük kapak: adresteki 100x100bb kısmını 600x600bb yapıyoruz
  const buyukKapak = album.artworkUrl100.replace('100x100bb', '600x600bb');
  // Çıkış yılı: "2014-10-27T07:00:00Z" → ilk 4 karakter "2014"
  const yil = album.releaseDate.substring(0, 4);
  // Fiyat para birimiyle: "9.99 USD" (bazı albümlerde fiyat yok)
  const fiyat = album.collectionPrice != null ? `${album.collectionPrice} ${album.currency}` : 'Fiyat yok';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: buyukKapak }} style={styles.cover} />
      <Text style={styles.title}>{album.collectionName}</Text>
      <Text style={styles.artist}>{album.artistName}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.info}>Tür: {album.primaryGenreName}</Text>
        <Text style={styles.info}>Çıkış yılı: {yil}</Text>
        <Text style={styles.info}>Şarkı sayısı: {album.trackCount}</Text>
        <Text style={styles.info}>Fiyat: {fiyat}</Text>
      </View>

      {/* Kayıtlıysa kırmızı "çıkar", değilse pembe "kaydet" */}
      <Pressable
        style={[styles.button, kayitli && styles.buttonRemove]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.buttonText}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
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
  infoBox: {
    alignSelf: 'stretch',
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  info: {
    fontSize: 15,
    color: '#0f172a',
    paddingVertical: 4,
  },
  button: {
    alignSelf: 'stretch',
    marginTop: 16,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#db2777',
  },
  buttonRemove: {
    backgroundColor: '#b91c1c',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
});
