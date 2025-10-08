# 📚 3D Katalog Görsel Dosyaları

Bu klasöre **Galvanorm katalog sayfalarını** eklemeniz gerekiyor.

## 📄 Gerekli Dosyalar

### 1. **Kapak ve Arka Kapak** (Zorunlu)
- `book-cover.jpg` - Katalog ön kapağı
- `book-back.jpg` - Katalog arka kapağı
- `book-cover-roughness.jpg` - Kapak için roughness map (opsiyonel, daha gerçekçi görünüm için)

### 2. **İç Sayfalar** (Sayfa numaralarıyla)
PDF'inizin her sayfasını ayrı görsel dosyası olarak export edin:
- `1.jpg` veya `1.png` - 1. sayfa
- `2.jpg` veya `2.png` - 2. sayfa
- `3.jpg` veya `3.png` - 3. sayfa
- ... ve böyle devam eder

## ⚙️ Sayfa Sayısını Ayarlama

`components/Book3D/UI.tsx` dosyasında sayfa sayısını güncelleyin:

```typescript
const PICTURES_COUNT = 10; // Kaç sayfa varsa bu sayıyı değiştirin
```

Örneğin, 20 sayfalık bir katalog için:
```typescript
const PICTURES_COUNT = 20;
```

## 🖼️ Önerilen Görsel Özellikleri

- **Format:** JPG veya PNG
- **Çözünürlük:** 2048x2732px (4:3 oran)
- **Dosya Boyutu:** Max 500KB (web performansı için)
- **Renk Profili:** sRGB

## 🔧 PDF'den Görsellere Dönüştürme

### Photoshop ile:
1. PDF'i Photoshop'ta açın
2. Her sayfayı "File → Export → Export As" ile JPG olarak kaydedin
3. Quality: 80-90% seçin

### Online Araçlar:
- https://www.adobe.com/acrobat/online/pdf-to-jpg.html
- https://www.ilovepdf.com/pdf_to_jpg

### Komut Satırı (ImageMagick):
```bash
magick convert -density 300 katalog.pdf -quality 90 textures/%d.jpg
```

## 📁 Klasör Yapısı Örneği

```
public/textures/
├── book-cover.jpg
├── book-back.jpg
├── book-cover-roughness.jpg (opsiyonel)
├── 1.jpg
├── 2.jpg
├── 3.jpg
├── 4.jpg
└── ... (diğer sayfalar)
```

## ✅ Kontrol Listesi

- [ ] PDF'i sayfa sayfa görsellere dönüştürdüm
- [ ] Kapak (`book-cover.jpg`) ekledim
- [ ] Arka kapak (`book-back.jpg`) ekledim
- [ ] Tüm sayfa görsellerini (1.jpg, 2.jpg, ...) ekledim
- [ ] `UI.tsx` dosyasında `PICTURES_COUNT` değerini güncelledim
- [ ] `npm install` komutunu çalıştırdım
- [ ] `npm run dev` ile test ettim

## 🚀 Test Etme

1. Paket yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcıda açın: http://localhost:3000
4. Katalog bölümüne (CatalogSection) scroll yapın
5. 3D kitabın düzgün yüklendiğini kontrol edin

## 🎯 İpuçları

- Tüm görseller aynı boyutta olmalı
- Dosya isimlerinde Türkçe karakter kullanmayın
- Dosya isimlerinde boşluk kullanmayın
- Görselleri optimize edin (TinyPNG, Squoosh gibi araçlarla)

## ❓ Sorun Giderme

### "Texture bulunamadı" hatası:
- Dosya isimlerin doğru olduğunu kontrol edin
- Dosya uzantılarının küçük harf olduğunu kontrol edin

### Sayfa sayısı uyuşmuyor:
- `UI.tsx` dosyasındaki `PICTURES_COUNT` değerini kontrol edin

### Görsel yüklenmiyor:
- Tarayıcı konsolunu (F12) kontrol edin
- Dosya yollarını kontrol edin
