# 🚀 3D KATALOG - HIZLI BAŞLANGIÇ

## 📦 1. PAKETLER İ YÜKLE
```bash
npm install
```

## 📸 2. PDF SAYFALARINI EKLE

### Gerekli Dosyalar:
`public/textures/` klasörüne ekleyin:

- ✅ `book-cover.jpg` - Ön kapak
- ✅ `book-back.jpg` - Arka kapak  
- ✅ `1.jpg` - 1. sayfa
- ✅ `2.jpg` - 2. sayfa
- ✅ `3.jpg` - 3. sayfa
- ✅ ... (diğer sayfalar)

### PDF'den Görsel Yapma:
- **Online:** https://www.ilovepdf.com/pdf_to_jpg
- **Photoshop:** File → Export → Export As → JPG

## ⚙️ 3. SAYFA SAYISINI AYARLA

`components/Book3D/UI.tsx` dosyasını aç:

```typescript
const PICTURES_COUNT = 10; // Kendi sayfa sayın
```

## ▶️ 4. ÇALIŞTIR
```bash
npm run dev
```

Tarayıcıda aç: **http://localhost:3000**

---

## 🎯 Hepsi Bu Kadar!

Daha fazla detay için: `3D-BOOK-INTEGRATION.md`

---

### Sorun mu var?
1. Tarayıcı konsolunu (F12) aç
2. `npm install` komutunu tekrar çalıştır
3. Dosya isimlerini kontrol et
