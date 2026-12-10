# Kişisel Portfolyo

## Proje Özeti
Bu depo, Ayşenur Yıldız'ın kişisel portfolyo sitesinin kaynak kodunu içermektedir. Site GitHub Pages üzerinde yayınlanır; iş deneyimleri, yarışma ve programlar, açık kaynak projeler, sertifikalar ve iletişim bilgileri tek sayfada bir araya getirilmiştir. Herhangi bir derleme adımı veya çatı (framework) kullanılmadan düz HTML, CSS ve JavaScript ile hazırlanmıştır.

Canlı adres: https://aysenuryldz.github.io/portfolio/

## İçerik
| Bölüm | Açıklama |
|---|---|
| Açılış | Kısa tanıtım ve seçili fotoğraflardan oluşan kart (bento) düzeni |
| Nasıl çalışıyorum | Çalışma sürecinin adımları |
| İşler | İş yerinde geliştirilen ve yayında olan sistemler |
| Yarışmalar ve programlar | Teknofest, TÜBİTAK destekli bitirme tezi, Erasmus+ ve mentorluk programları |
| Açık kaynak projeler | GitHub'daki seçilmiş depolara bağlantılar |
| Sertifikalar | Önem sırasına göre sertifikalar; doğrulanabilenler veren kurumun doğrulama sayfasına bağlıdır |
| Deneyim ve teknoloji | Deneyim özeti ve kullanılan teknolojiler |
| İletişim | E-posta, LinkedIn, GitHub ve Medium bağlantıları |

## Özellikler
- **İki dil:** Türkçe ve İngilizce içerik aynı sayfada yer alır; dil düğmesiyle değiştirilir. İlk açılışta tarayıcı dili esas alınır, seçim tarayıcıda saklanır.
- **Açık ve koyu tema:** Sistem tercihine göre başlar, tema düğmesiyle değiştirilebilir.
- **Yumuşak kaydırma:** Lenis kütüphanesi ile sağlanır; sayfa içi bağlantılar ilgili bölüme kaydırır.
- **Animasyonlar:** Bölümler görünür alana girdikçe `IntersectionObserver` ile belirir; başarı kartlarında fotoğraflar sırayla değişir. İşletim sisteminde hareket azaltma tercihi açıksa animasyonlar ve yumuşak kaydırma devre dışı kalır.
- **Görüntü inceleyici:** Fotoğraf ve sertifikalar tıklandığında büyük boyutta, ileri-geri gezinilebilir bir pencerede açılır.
- **Tespit kutusu efekti:** Fare ile görsellerin üzerine gelindiğinde nesne tespiti modellerinin çıktısına benzeyen etiketli bir çerçeve gösterilir (yalnızca fare kullanılan cihazlarda).
- **Duyarlı tasarım:** Düzen masaüstü, tablet ve telefon genişliklerine göre uyarlanır.

## Kurulum ve Çalıştırma
Site statik dosyalardan oluştuğu için kurulum gerektirmez. Yerelde görüntülemek için depo klasöründe basit bir HTTP sunucusu başlatmak yeterlidir:

```bash
git clone https://github.com/AysenurYldz/portfolio.git
cd portfolio
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın. Yazı tipleri ve Lenis kütüphanesi CDN üzerinden yüklendiği için internet bağlantısı gerekir.

### Yayınlama
Site, GitHub Pages ile depo kökünden yayınlanır. Kökteki `.nojekyll` dosyası, dosyaların Jekyll işlemesi olmadan olduğu gibi sunulmasını sağlar. Ana dala gönderilen değişiklikler canlı adrese yansır.

## Klasör Yapısı

```
├── index.html          # Tüm sayfa: HTML, CSS ve JavaScript tek dosyada
├── assets/
│   ├── foto/           # Etkinlik, yarışma ve portre fotoğrafları (WebP)
│   └── sertifika/      # Sertifika görselleri (WebP)
├── .nojekyll           # GitHub Pages için Jekyll işlemesini kapatır
└── README.md
```

## Kullanılan Teknolojiler
- HTML5, CSS3, JavaScript (çatısız, derleme adımı yok)
- [Lenis](https://github.com/darkroomengineering/lenis) 1.1.20 (yumuşak kaydırma, jsDelivr üzerinden)
- Google Fonts: Outfit (başlıklar) ve DM Sans (metin)
- GitHub Pages
