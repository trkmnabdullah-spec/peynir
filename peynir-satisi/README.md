# 🧀 Anadolu Peynirleri - Premium E-Ticaret Sayfası

Türkiye'nin yöresel peynirleri için modern, premium görünümlü ve **cookie tabanlı sepet sistemi** ile çalışan tek sayfalık e-ticaret uygulaması.

## 📋 Özellikler

### ✅ Zorunlu Sepet Özellikleri
1. ✓ Ürünü sepete ekleme
2. ✓ Sepetten ürün çıkarma
3. ✓ Aynı ürünü birden fazla ekleyince adet artma
4. ✓ Sepette adet azaltma desteği
5. ✓ Sepeti tamamen boşaltma
6. ✓ Sepette toplam ürün sayısı (Badge)
7. ✓ Ara toplam ve genel toplam fiyat
8. ✓ Sayfa yenilemede sepet korunması (Cookie)
9. ✓ Boş sepet mesajı

### 🎨 Tasarım Özellikleri
- **Premium & Modern**: Sıcak, butik şarküteri estetiği
- **Renkler**: Krem, beyaz, toprak tonları, açık sarı, koyu yeşil
- **Responsive**: Mobil ve masaüstünde mükemmel çalışma
- **Animasyonlar**: Smooth geçişler ve interaktif butonlar
- **Hero Alanı**: "Anadolu'nun En Güzel Peynirleri" başlığı
- **Sepet Paneli**: Yan panel şeklinde, overlay ile kapanma

### 💻 Teknik Olarak
- **Frontend Only**: Veritabanı yok
- **Cookie Storage**: localStorage değil, cookies kullanımı
- **Modüler Kod**: Temiz, okunabilir JavaScript
- **Cookie Fonksiyonları**: Emniyetli getCookie, setCookie, deleteCookie
- **Hata Yönetimi**: JSON parse ve cookie hatalarına karşı koruma
- **Ürün Verileri**: JSON dizisi içinde statik veriler

## 📦 Dosya Yapısı

```
peynir-satisi/
├── index.html      # HTML - Layout ve yapı
├── style.css       # CSS - Tasarım ve responsive
├── app.js          # JavaScript - Mantık ve sepet sistemi
└── README.md       # Bu dosya
```

## 🚀 Kullanım

1. **Dosyaları açın**: Bir web tarayıcısında `index.html` dosyasını aç
2. **Ürün seç**: Peynir kartlarından bir ürünü gör
3. **Sepete ekle**: "Sepete Ekle" düğmesine tıkla
4. **Sepeti aç**: 🛒 ikonu üzerindeki sepet butonuna tıkla
5. **Adetleri yönet**: +/− düğmeleri ile adetleri ayarla
6. **Ürün sil**: Kart üzerindeki 🗑️ düğmesi ile sil
7. **Sipariş tamamla**: "Siparişi Tamamla" düğmesine tıkla
8. **Kaç yenilensin**: Sepet cookie'de kaydedilecek ve korunacak!

## 🧀 Örnek Ürünler

| Ürün | Fiyat | Yöre | Açıklama |
|------|-------|------|---------|
| Ezine Peyniri | ₺89,99 | Çanakkale | Koyun sütü, yumuşak ve lezzetli |
| Kars Kaşarı | ₺75,99 | Kars | Sert, keskin tat, meşhur |
| Van Otlu Peyniri | ₺95,99 | Van | Dağ otlarıyla aromatik |
| Mihaliç Peyniri | ₺87,99 | Bursa | İnce ve elastik yapı |
| Tulum Peyniri | ₺82,99 | Kayseri | Tulum olgunlaştırma, yoğun |
| Çeçil Peyniri | ₺69,99 | Erzurum | Uzun teller, hafif tuzlu |

## 🍪 Cookie Yapısı

Sepet cookie'de JSON formatında kaydedilir:

```javascript
// Cookie adı: "peynir_cart"
// Cookie örneği:
[
    {
        "id": 1,
        "name": "Ezine Peyniri",
        "price": 89.99,
        "image": "https://images.unsplash.com/...",
        "quantity": 2
    },
    {
        "id": 3,
        "name": "Van Otlu Peyniri",
        "price": 95.99,
        "image": "https://images.unsplash.com/...",
        "quantity": 1
    }
]
```

## 🔧 JavaScript API'si

### Cookie Fonksiyonları
```javascript
// Cookie'den değer al
const value = getCookie("peynir_cart");

// Cookie'ye değer yaz (30 gün geçerli)
setCookie("peynir_cart", JSON.stringify(items), 30);

// Cookie'yi sil
deleteCookie("peynir_cart");
```

### Sepet Yönetimi
```javascript
// Sepeti oluştur
const cart = new ShoppingCart("peynir_cart");

// Ürün ekle
cart.addItem(product, quantity);

// Ürünü çıkar
cart.removeItem(productId);

// Adet artır
cart.increaseQuantity(productId);

// Adet azalt
cart.decreaseQuantity(productId);

// Adet ayarla
cart.setQuantity(productId, quantity);

// Sepeti boşalt
cart.clear();

// Toplam ürün sayısı
const totalItems = cart.getTotalItems();

// Toplam fiyat
const total = cart.getTotal();

// Tüm öğeleri al
const items = cart.getItems();
```

## 🎯 Teknik Detaylar

### HTML
- Semantic HTML5 yapısı
- Mobile-first responsive meta tag
- Erişilebilir form ve butonlar
- SVG emoji iconları (gerçek sembolleri)

### CSS
- CSS Grid ve Flexbox
- CSS Variables (özel renkler)
- Media queries (responsive breakpoints)
- Smooth transitions ve animations
- Premium tasarım prensipleri

### JavaScript
- **Modüler yapı**: ShoppingCart sınıfı
- **Hata yönetimi**: Try-catch blokları
- **Event delegation**: Yardımcı fonksiyonlar
- **Fonksiyonel programlama**: Array methods
- **DOM manipulation**: Temiz şekilde güncelleme

## 🔒 Güvenlik & Hata Yönetimi

✓ JSON parse hatalarına karşı try-catch  
✓ Cookie encoding/decoding ile XSS önleme  
✓ Numeric input validasyonu  
✓ Olay işleme koruması  
✓ Cookie boyut kontrolü  

## 📱 Responsive Breakpoints

- **Masaüstü**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🎨 Renk Paleti

```css
--color-primary: #2d5a3d        /* Koyu yeşil */
--color-secondary: #f5e6d3      /* Krem */
--color-accent: #daa520         /* Açık sarı/altın */
--color-light: #faf8f3          /* Açık krem */
--color-dark: #2c2416           /* Toprak */
```

## 🚀 Nasıl Başlatılır

### Kolay yol:
```bash
# 1. Dosyaları indir/copy et
# 2. index.html dosyasını bir web tarayıcısında aç
# 3. İşte bu! Uygulama çalışıyor
```

### (Opsiyonel) Python HTTP Server:
```bash
# Python 3
python -m http.server 8000

# Tarayıcı: http://localhost:8000
```

### (Opsiyonel) Node.js http-server:
```bash
npm install -g http-server
http-server

# Tarayıcı: http://localhost:8080
```

## 💡 İleri Özellikler (Yapılabilecek)

- [ ] Ödeme entegrasyonu (Stripe, PayPal)
- [ ] Veritabanı entegrasyonu (MongoDB, PostgreSQL)
- [ ] Kullanıcı hesapları ve oturum açma
- [ ] Admin paneli ürün yönetimi için
- [ ] Sipariş geçmişi ve takibi
- [ ] Email bildirimleri
- [ ] Ürün filtresi ve arama
- [ ] Farklı kargo seçenekleri
- [ ] Kupon/İndirim kodu
- [ ] Kullanıcı yorumları ve puanlandırması

## 📞 Teknik Destek

**Browser Konsolu (F12 - Console):**
- Sepet verilerini JSON olarak görmek için tab'ı aç
- Hata mesajları orada görüntülenir
- Cookie'leri test edebilirsin

## 📄 Lisans

Bu proje demo amaçlıdır. Özgürce kullanabilirsiniz.

---

**Yapılan**: 2026 | **Teknoloji**: HTML5, CSS3, Vanilla JavaScript, Cookies  
**Mucit**: Anadolu Peynirleri Demo Team  
🧀 **Afiyet olsun!** 🧀
