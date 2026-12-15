# Pop Rafı · BSM447 Dönem Ödevi

React Native + Expo ile yazılmış, iTunes'taki pop albümlerini listeleyen ve beğendiklerimi kaydedebildiğim bir albüm rafı uygulaması.

| | |
|---|---|
| **Öğrenci no** | G231210090 |
| **Ad Soyad** | Ekrem Emre Büyükcoşkun |
| **Konu** | K26 · Albüm Rafı  |
| **Varyant** | d · Pop |
| **API** | `https://itunes.apple.com/search?limit=25&term=pop&entity=album` |
| **Ek kural** | 2 · A→Z / Z→A sıralama: düğme sırayı değiştirir, düğmenin yazısı o anki sırayı gösterir |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`): kaydedilen albümler JSON olarak telefonda saklanır, uygulama kapatılıp açılınca yerinde durur |
| **Expo SDK** | 58 |

## Ekranlar

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/liste.png) | ![Detay](docs/detay.png) | ![Kaydedilenler](docs/kaydedilenler.png) |

- **Liste:** Albümler uygulama açılırken API'den `fetch` ile çekilir ve `FlatList` ile listelenir (anahtar: `collectionId`). Her satırda kapak (`artworkUrl100`), albüm adı (`collectionName`) ve sanatçı (`artistName`) var. Üstteki arama kutusu büyük/küçük harfe duyarsız süzer. "Sıra: A → Z" düğmesi sırayı tersine çevirir.
- **Detay:** Stack Navigator ile açılır; albüm `route.params` ile gelir. Büyük kapak (`100x100bb` → `600x600bb`), tür, çıkış yılı (tarihten ayıklanır), şarkı sayısı, para birimiyle fiyat ve "Kaydet / Kaydedilenlerden çıkar" düğmesi.
- **Kaydedilenler:** AsyncStorage'dan okunan kayıtlar. Bir kayda dokununca aynı Detay ekranı açılır.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator), Detay bunların üstünde (Stack Navigator).

## Bağlantılar

- **APK:** https://expo.dev/accounts/ekrememrebuyukcoskun/projects/bsm447-odev-g231210090/builds/0fc1d2c7-27a9-4beb-82f4-5d144656ef4a
- **Ekran kaydı:** https://drive.google.com/file/d/1epIMIJ8GR_oIVxuiK_TEojmNkLCoY3s-/view?usp=drive_link
## Çalıştırma

```bash
npm install
npx expo start
```

Telefondaki Expo Go ile QR kodu okutun. Telefon ve bilgisayar aynı ağda değilse: `npx expo start --tunnel`.

APK üretmek için:

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## Dosyalar

```
App.js                         Navigasyon: Stack + Bottom Tab
depolama.js                    AsyncStorage okuma / yazma
screens/ListeEkrani.js         API, arama, sıralama, liste
screens/DetayEkrani.js         Detay ve Kaydet / Çıkar
screens/KaydedilenlerEkrani.js Kaydedilen albümler
app.json                       Uygulama adı ve simgesi
eas.json                       APK (preview) ayarı
```
