// Kaydedilen albümleri telefonda kalıcı olarak saklayan yardımcı fonksiyonlar.
// AsyncStorage yalnızca metin (string) saklar; bu yüzden diziyi JSON'a çeviriyoruz.
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenAlbumler';

// Kayıtlı albüm dizisini getir (hiç kayıt yoksa boş dizi)
export async function kayitlariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Verilen diziyi telefona yaz
export async function kayitlariYaz(liste) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}
