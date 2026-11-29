# PİKSELİ -- Antigravity Proje Başlangıç Rehberi

**Slogan:** Eğlenerek öğrenmenin adresi!\
**Hedef kitle:** 1--8. sınıf öğrencileri\
**İlk sürüm:** Ders bağımsız eğitici oyun platformu\
**Geliştirme ortamı:** Google Antigravity

------------------------------------------------------------------------

## 1. Proje vizyonu

PİKSELİ; ilkokul ve ortaokul öğrencilerinin eğlenerek öğrenebileceği,
öğretmenlerin sınıfta akıllı tahta üzerinden kullanabileceği dijital
eğitici oyun platformudur.

İlk sürümde öncelik, üyelik gerektirmeyen ve doğrudan oynanabilen
kaliteli oyunlardır.

### Temel kullanım senaryoları

-   Öğretmen akıllı tahtadan siteyi açar.
-   Öğrenciler sınıf seviyelerine uygun oyunu seçer.
-   Oyun dokunmatik ekran veya fare ile oynanır.
-   Tek kişilik oyunlarda öğrenci bireysel oynar.
-   İki kişilik oyunlarda iki öğrenci aynı ekranın farklı taraflarını
    kullanarak yarışır.
-   Oyun tamamlandığında sonuç ve puan ekranda gösterilir.

## 2. Marka kimliği

  -----------------------------------------------------------------------
  Öğe                                 Karar
  ----------------------------------- -----------------------------------
  Marka adı                           PİKSELİ

  Slogan                              Eğlenerek öğrenmenin adresi!

  Maskot                              Turkuaz renkli, sevimli keşif
                                      robotu

  Marka karakteri                     Meraklı, yardımsever, enerjik ve
                                      keşfetmeyi seven

  Marka ilişkisi                      Öğretmen Bozok tarafından
                                      desteklenen bağımsız alt marka
  -----------------------------------------------------------------------

### Renk paleti

  Renk          HEX         Kullanım
  ------------- ----------- --------------------------------------
  Turkuaz       `#00A6A6`   Ana marka rengi
  Sarı          `#FFB547`   Önemli butonlar, ödüller ve vurgular
  Mercan        `#FF6B6B`   Dikkat ve hareket vurguları
  Mor           `#8067DC`   Oyun kategorileri ve ikincil alanlar
  Yeşil         `#63C98B`   Başarı ve olumlu durumlar
  Kırık beyaz   `#F7F5EF`   Genel arka plan

Tasarım renkli, enerjik ve çocuk dostu olmalı; ancak 5--8. sınıf
öğrencilerine fazla bebeksi görünmemelidir. Akıllı tahta kullanımında
büyük dokunma alanları, okunaklı metinler ve sade oyun ekranları tercih
edilmelidir.

## 3. Hedef cihazlar ve kullanım gereksinimleri

Öncelik sırası:

1.  Akıllı tahta ve 16:9 yatay ekran
2.  Masaüstü ve dizüstü bilgisayar
3.  Tablet
4.  Telefon

### Kontrol ve ekran gereksinimleri

-   Dokunmatik ekran, fare ve mümkün olduğunda klavye desteği.
-   Büyük ve kolay seçilebilir butonlar.
-   Tam ekran oyun modu.
-   Farklı ekran boyutlarına uyum sağlayan yerleşim.
-   Dokunma olaylarında çift tetikleme ve istenmeyen sayfa kaydırmasını
    önleme.
-   Oyun alanında metin ve kontrol öğelerinin rahat okunması.
-   İki oyunculu oyunlarda aynı cihazda, ekranın iki tarafını kullanan
    kontrol düzeni.
-   Oyun sırasında yanlışlıkla sayfadan çıkmayı azaltan arayüz.
-   Sesleri kapatma/açma ve oyunu yeniden başlatma kontrolleri.

## 4. İlk sürümün kapsamı

### İlk sürümde olacaklar

-   Ana sayfa ve oyun kataloğu.
-   Oyun kategorileri.
-   Oyun arama ve filtreleme.
-   Tek kişilik oyunlar.
-   Aynı ekranda iki kişilik oyunlar.
-   Tam ekran oyun deneyimi.
-   Dokunmatik ve fare kontrolleri.
-   Oyun sonu puan/sonuç ekranı.
-   Yerel JSON tabanlı oyun kataloğu.
-   Üyelik olmadan doğrudan kullanım.

### İlk sürümde olmayacaklar

-   Öğrenci üyeliği ve giriş sistemi.
-   Öğrenci profilleri.
-   Çevrim içi çok oyunculu oyun.
-   Öğrenci verisi ve kişisel bilgi toplama.
-   Veritabanı gerektiren özellikler.
-   Ödeme ve abonelik sistemi.

İhtiyaç ortaya çıkmadan bu özellikler eklenmemelidir.

## 5. İlk oyun listesi

    No Oyun                       Oyun modu
  ---- -------------------------- -------------------
     1 Hafıza Kartları            Tek / iki kişilik
     2 Eşini Bul                  Tek / iki kişilik
     3 Kelime Avı                 Tek kişilik
     4 Bilgi Düellosu             İki kişilik
     5 Doğru mu Yanlış mı?        Tek / iki kişilik
     6 Yapboz                     Tek kişilik
     7 Sıralamayı Bul             Tek / iki kişilik
     8 Farklı Olanı Bul           Tek / iki kişilik
     9 Hızlı Cevap                İki kişilik
    10 Gizli Resim                Tek kişilik
    11 Labirent                   Tek kişilik
    12 Şekil ve Renk Eşleştirme   Tek / iki kişilik

İlk aşamada 12 oyunun tamamını aynı anda geliştirmeye çalışma. Önce
ortak oyun altyapısını doğrulayacak 3 prototip geliştir:

1.  Hafıza Kartları
2.  Eşini Bul
3.  Bilgi Düellosu

## 6. Önerilen teknoloji altyapısı

  Teknoloji      Kullanım amacı
  -------------- -----------------------------------------------
  Next.js        Ana web sitesi, sayfalar ve oyun kataloğu
  TypeScript     Tip güvenliği ve sürdürülebilir kod
  Tailwind CSS   Arayüz ve tasarım sistemi
  Phaser         Etkileşimli oyun sahneleri ve oyun mekaniği
  JSON           İlk sürümde oyun tanımları ve içerik verileri
  Git / GitHub   Sürüm kontrolü ve yedekleme
  Vercel         Yayınlama

### Next.js ve Phaser görev ayrımı

-   Next.js; ana sayfa, kategori sayfaları, arama, filtreleme, oyun
    detayları ve genel gezinmeden sorumludur.
-   Phaser; oyun sahnesi, oyun döngüsü, animasyon, puanlama ve oyun
    etkileşimlerinden sorumludur.
-   Phaser bileşenleri tarayıcı tarafında yüklenmelidir. Sunucu
    tarafında DOM veya tarayıcı API'si bekleyen Phaser kodu
    çalıştırılmamalıdır.
-   Her oyunun kendi sahnesi veya oyun modülü bulunmalıdır.
-   Ortak oyun kontrolleri ve sonuç ekranları tekrar kullanılabilir
    olmalıdır.

Teknoloji sürümlerini kurulum sırasında güncel ve birbiriyle uyumlu
olacak şekilde kontrol et. Paket sürümlerini tahmin ederek sabitleme.

## 7. Oyun mimarisi için ilkeler

Her oyun ortak bir sözleşmeye uymalıdır. Örnek yaşam döngüsü:

1.  Hazırlık
2.  Başlatma
3.  Oynanış
4.  Duraklatma
5.  Tamamlama
6.  Yeniden başlatma

Her oyunda mümkün olduğunca ortak biçimde şu bilgiler bulunmalıdır:

-   Oyun kimliği
-   Oyun adı
-   Kısa açıklama
-   Kapak görseli
-   Kategori
-   Desteklenen oyuncu sayısı
-   Sınıf seviyesi veya yaş aralığı
-   Oyun rotası
-   Yayında olup olmadığı

Oyun kataloğu ile oyun kodu birbirinden ayrılmalıdır. Yeni oyun eklemek,
mevcut oyunların kodunu değiştirmeyi gerektirmemelidir.

## 8. İki kişilik oyun ilkeleri

İlk sürümde iki kişilik oyunlar aynı cihazda oynanacaktır; çevrim içi
çok oyunculu sistem yapılmayacaktır.

-   Ekranın sol tarafı Oyuncu 1'e, sağ tarafı Oyuncu 2'ye ayrılabilir.
-   Her oyuncunun dokunma alanı açıkça belirlenmelidir.
-   Aynı anda gerçekleşen dokunmalar doğru oyuncuya atanmalıdır.
-   Oyuncu alanları renk, isim ve simgeyle ayırt edilmelidir.
-   Puanlama ve tur sırası oyun mantığında merkezi olarak
    yönetilmelidir.
-   Oyun sonunda kazanan, puanlar veya beraberlik açıkça
    gösterilmelidir.
-   Tek oyunculu kullanımda iki oyunculu arayüz zorunlu olmamalıdır.

## 9. Güvenlik, erişilebilirlik ve performans

-   İlk sürümde gereksiz kişisel veri toplanmamalıdır.
-   Harici kaynaklardan gelen metinler güvenilir kabul edilmemelidir.
-   Kullanıcı girdileri gerektiğinde doğrulanmalıdır.
-   Görseller optimize edilmeli ve gereksiz büyük dosyalardan
    kaçınılmalıdır.
-   Oyun sahneleri kapatıldığında olay dinleyicileri ve kaynaklar
    temizlenmelidir.
-   Animasyonlar düşük güçlü cihazlarda performansı bozmayacak şekilde
    tasarlanmalıdır.
-   Renk tek başına doğru/yanlış veya oyuncu ayrımı için
    kullanılmamalıdır.
-   Yeterli kontrast, okunaklı yazı ve klavye erişimi gözetilmelidir.
-   Ses kapatma seçeneği bulunmalıdır.

## 10. Geliştirme aşamaları ve tamamlanma kriterleri

### Aşama 1 -- Proje kurulumu

-   Next.js ve TypeScript projesi oluşturulur.
-   Tailwind CSS yapılandırılır.
-   Git deposu başlatılır.
-   Gerekli proje dokümantasyonu eklenir.
-   Proje yerel ortamda hatasız çalışır.

**Tamamlanma kriteri:** Ana sayfa tarayıcıda açılır, geliştirme ve
derleme komutları çalışır.

### Aşama 2 -- Marka ve tasarım sistemi

-   Logo alanı ve maskot kullanımı belirlenir.
-   Renk, yazı tipi, boşluk ve buton standartları oluşturulur.
-   Masaüstü ve akıllı tahta ana sayfa tasarımı hazırlanır.
-   Mobil/tablet uyumu kontrol edilir.

**Tamamlanma kriteri:** Tutarlı tasarım sistemi ve çalışan ana sayfa
ortaya çıkar.

### Aşama 3 -- Oyun kataloğu

-   Oyun kartları oluşturulur.
-   Kategori, arama ve filtreleme eklenir.
-   Oyun detay ve başlatma akışı hazırlanır.
-   Katalog JSON verisinden beslenir.

**Tamamlanma kriteri:** Yeni bir katalog kaydı ekleyerek oyun listesinde
yeni kart gösterilebilir.

### Aşama 4 -- Ortak oyun altyapısı

-   Phaser tarayıcı tarafında entegre edilir.
-   Oyun başlatma, duraklatma ve bitirme akışı kurulur.
-   Tam ekran ve ses kontrolleri eklenir.
-   Dokunmatik ve fare etkileşimleri test edilir.

**Tamamlanma kriteri:** Örnek bir oyun sahnesi farklı cihaz boyutlarında
çalışır.

### Aşama 5 -- İlk üç oyun

-   Hafıza Kartları
-   Eşini Bul
-   Bilgi Düellosu

**Tamamlanma kriteri:** Üç oyun da başlatılabilir, tamamlanabilir ve
yeniden oynanabilir. İki kişilik oyun aynı cihazda iki ayrı dokunma
alanını destekler.

### Aşama 6 -- Yönetim ve içerik sistemi

-   Oyun ekleme/düzenleme ihtiyacı değerlendirilir.
-   İlk sürümde JSON tabanlı içerik yönetimi korunur.
-   Yönetim paneli gerekiyorsa güvenli erişim ve yetkilendirme
    tasarlanır.

**Tamamlanma kriteri:** Oyun kataloğu kontrollü biçimde güncellenebilir.
Yönetim paneli gereksiz yere herkese açık bırakılmaz.

### Aşama 7 -- Test ve yayınlama

-   Akıllı tahta ve dokunmatik testleri yapılır.
-   Masaüstü, tablet ve telefon testleri yapılır.
-   Üretim derlemesi kontrol edilir.
-   GitHub ve Vercel yayını hazırlanır.

**Tamamlanma kriteri:** Yayındaki sürümde ana gezinme ve ilk üç oyun
sorunsuz çalışır.

------------------------------------------------------------------------

# 11. Antigravity için ilk görev

Aşağıdaki promptu Antigravity Agent paneline gönder.

> **Önemli:** Bu ilk görevde kod yazılmayacak ve proje dosyaları
> oluşturulmayacak. Önce mimari plan hazırlanacak ve onay beklenecek.

``` text
# PİKSELİ – Proje Mimari Planlama

Sen deneyimli bir yazılım mimarı, Next.js geliştiricisi ve eğitim teknolojileri uzmanısın.

PİKSELİ isimli, 1–8. sınıf öğrencilerine yönelik dijital eğitici oyun platformu geliştiriyoruz.

Projenin amacı:
Akıllı tahtalarda, dokunmatik ekranlarda, bilgisayarlarda ve tabletlerde çalışabilen eğitici oyun platformu oluşturmak.

Marka:
- İsim: PİKSELİ
- Slogan: Eğlenerek öğrenmenin adresi!
- Maskot: Turkuaz renkli, sevimli keşif robotu.
- Ana renk: #00A6A6
- Sarı: #FFB547
- Mercan: #FF6B6B
- Mor: #8067DC
- Yeşil: #63C98B
- Arka plan: #F7F5EF

Teknoloji tercihleri:
- Next.js
- TypeScript
- Tailwind CSS
- Phaser oyun motoru
- Git ve GitHub
- Vercel

İlk sürüm:
- Üyelik sistemi olmayacak.
- Veritabanı başlangıçta kullanılmayacak.
- Oyunlar yerel JSON tabanlı katalogdan yönetilecek.
- Ders bağımsız eğitici oyunlar bulunacak.
- Akıllı tahta ve 16:9 ekranlar öncelikli olacak.
- Dokunmatik ekran ve fare desteği bulunacak.
- Tek kişilik ve aynı cihazda iki kişilik oyunlar desteklenecek.

İlk oyunlar:
1. Hafıza Kartları
2. Eşini Bul
3. Kelime Avı
4. Bilgi Düellosu
5. Doğru mu Yanlış mı?
6. Yapboz
7. Sıralamayı Bul
8. Farklı Olanı Bul
9. Hızlı Cevap
10. Gizli Resim
11. Labirent
12. Şekil ve Renk Eşleştirme

İlk görevinde:
1. Teknik mimariyi analiz et.
2. Next.js ve Phaser entegrasyonunu planla.
3. Önerilen klasör yapısını açıkla.
4. Oyun modüllerinin bağımsız yapısını tasarla.
5. Aynı ekranda iki oyunculu oyun mimarisini açıkla.
6. Dokunmatik ve akıllı tahta gereksinimlerini belirle.
7. Performans, erişilebilirlik ve güvenlik risklerini değerlendir.
8. Projeyi geliştirme aşamalarına böl.
9. Her aşamanın tamamlanma kriterlerini yaz.

Kurallar:
- Şimdilik kod yazma.
- Dosya oluşturma veya silme.
- Gereksiz kütüphane kullanma.
- İhtiyaç yokken veritabanı veya üyelik ekleme.
- Teknik kararların gerekçelerini açıkla.
- Önce mimari planı sun ve kullanıcı onayını bekle.
```

------------------------------------------------------------------------

## 12. Antigravity çalışma kuralları

-   Her aşamadan önce plan oluştur.
-   Büyük değişiklikleri onaylamadan uygulama.
-   Çalışan özellikleri gereksiz yere yeniden yazma.
-   Her oyunu bağımsız modül olarak geliştir.
-   Her özellikten sonra test yap.
-   Tamamlanan aşamaları Git commit ile kaydet.
-   Tarayıcıda gerçek kullanım testleri yap.
-   Bir hata oluşursa yeni özellik eklemeden önce hatayı çöz.

## 13. İlk görev sonunda kontrol listesi

-   [ ] Mimari plan hazırlandı.
-   [ ] Next.js ve Phaser entegrasyonu açıklandı.
-   [ ] Klasör yapısı belirlendi.
-   [ ] Oyun modülü standardı belirlendi.
-   [ ] İki oyunculu oyun yaklaşımı belirlendi.
-   [ ] Akıllı tahta gereksinimleri belirlendi.
-   [ ] Geliştirme aşamaları ve kabul kriterleri yazıldı.
-   [ ] Kullanıcı onayı alındı.
