/* ============================================
   ANADOLU PEYNİRLERİ - JAVASCRIPT UYGULAMASI
   ============================================ */

// ============================================
// 1. COOKIE YÖNETİMİ - Temiz ve Güvenli Fonksiyonlar
// ============================================

/**
 * Cookie'den değeri al
 * @param {string} name - Cookie ismi
 * @returns {string|null} - Cookie değeri veya null
 */
function getCookie(name) {
    const nameEQ = name + "=";
    const cookies = document.cookie.split(';');
    
    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.indexOf(nameEQ) === 0) {
            const value = cookie.substring(nameEQ.length);
            try {
                return decodeURIComponent(value);
            } catch (e) {
                console.error('Cookie parse hatası:', e);
                return null;
            }
        }
    }
    return null;
}

/**
 * Cookie'ye değer yaz
 * @param {string} name - Cookie ismi
 * @param {string} value - Cookie değeri
 * @param {number} days - Geçerlilik süresi (gün)
 */
function setCookie(name, value, days = 30) {
    try {
        const encodedValue = encodeURIComponent(value);
        let expires = "";
        
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
            expires = "; expires=" + date.toUTCString();
        }
        
        document.cookie = name + "=" + encodedValue + expires + "; path=/";
    } catch (e) {
        console.error('Cookie ayarlama hatası:', e);
    }
}

/**
 * Cookie'yi sil
 * @param {string} name - Cookie ismi
 */
function deleteCookie(name) {
    try {
        setCookie(name, "", -1);
    } catch (e) {
        console.error('Cookie silme hatası:', e);
    }
}

// ============================================
// 2. ÜRÜN VERİLERİ
// ============================================

const products = [
    {
        id: 1,
        name: "Ezine Peyniri",
        price: 89.99,
        region: "Çanakkale",
        description: "Ezine'nin meşhur, koyun sütünden yapılan yumuşak ve lezzetli peyniri",
        image: "https://images.unsplash.com/photo-1589985643955-bea3fc7b3ecc?w=500&h=500&fit=crop"
    },
    {
        id: 2,
        name: "Kars Kaşarı",
        price: 75.99,
        region: "Kars",
        description: "Kars'ın dağlık bölgelerinde üretilen, sert ve keskin tadı ile ünlü peynir",
        image: "https://images.unsplash.com/photo-1618164436241-4473940571db?w=500&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Van Otlu Peyniri",
        price: 95.99,
        region: "Van",
        description: "Van yöresi otlarından yapılan, aromalı ve sağlıklı peynir çeşidi",
        image: "https://images.unsplash.com/photo-1563914108-8dda34a1e9ca?w=500&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Mihaliç Peyniri",
        price: 87.99,
        region: "Bursa",
        description: "Bursa'nın tarihi Mihaliç kasabasında üretilen, ince ve elastik peynir",
        image: "https://images.unsplash.com/photo-1452195488374-1ffdab5f0a3f?w=500&h=500&fit=crop"
    },
    {
        id: 5,
        name: "Tulum Peyniri",
        price: 82.99,
        region: "Kayseri",
        description: "Kayseri dağlarında tulum içinde olgunlaştırılan, yoğun ve besleyici peynir",
        image: "https://images.unsplash.com/photo-1564680096055-1e0b8f91f6a0?w=500&h=500&fit=crop"
    },
    {
        id: 6,
        name: "Çeçil Peyniri",
        price: 69.99,
        region: "Erzurum",
        description: "Uzun telleri şeklinde hazırlanan, hafif tuzlu ve lezzetli peynir",
        image: "https://images.unsplash.com/photo-1573523868081-8d71a4a0efbc?w=500&h=500&fit=crop"
    }
];

// ============================================
// 3. SEPİS YÖNETIM SİSTEMİ
// ============================================

class ShoppingCart {
    constructor(cookieName = "cart") {
        this.cookieName = cookieName;
        this.items = this.loadFromCookie();
    }

    /**
     * Cookie'den sepeti yükle
     * @returns {Array} - Sepet öğeleri
     */
    loadFromCookie() {
        const cartData = getCookie(this.cookieName);
        if (!cartData) return [];
        
        try {
            const parsed = JSON.parse(cartData);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.error('Sepet yükleme hatası:', e);
            return [];
        }
    }

    /**
     * Sepeti cookie'ye kaydet
     */
    saveToCookie() {
        try {
            const jsonString = JSON.stringify(this.items);
            setCookie(this.cookieName, jsonString, 30);
        } catch (e) {
            console.error('Sepet kaydetme hatası:', e);
        }
    }

    /**
     * Ürün sepete ekle veya adetini artır
     * @param {Object} product - Ürün nesnesi
     * @param {number} quantity - Adet (varsayılan: 1)
     */
    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        this.saveToCookie();
    }

    /**
     * Ürünü sepetten çıkar
     * @param {number} productId - Ürün ID'si
     */
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToCookie();
    }

    /**
     * Ürün adetini azalt, sıfırsa çıkar
     * @param {number} productId - Ürün ID'si
     */
    decreaseQuantity(productId) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity--;
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveToCookie();
            }
        }
    }

    /**
     * Ürün adetini artır
     * @param {number} productId - Ürün ID'si
     */
    increaseQuantity(productId) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity++;
            this.saveToCookie();
        }
    }

    /**
     * Adet doğrudan ayarla
     * @param {number} productId - Ürün ID'si
     * @param {number} quantity - Yeni adet
     */
    setQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveToCookie();
            }
        }
    }

    /**
     * Sepeti tamamen boşalt
     */
    clear() {
        this.items = [];
        this.saveToCookie();
    }

    /**
     * Toplam öğe sayısını al
     * @returns {number} - Toplam adet
     */
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    /**
     * Toplam fiyatı hesapla
     * @returns {number} - Toplam fiyat
     */
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    /**
     * Sepeti al
     * @returns {Array} - Sepet öğeleri
     */
    getItems() {
        return this.items;
    }
}

// ============================================
// 4. UYGULAMA BAŞLATMA ve DOM İŞLEMLERİ
// ============================================

// Sepeti oluştur
const cart = new ShoppingCart("peynir_cart");

// DOM Elemanları
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartContent = document.getElementById('cartContent');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

/**
 * Ürün kartını HTML'ye dönüştür
 * @param {Object} product - Ürün nesnesi
 * @returns {string} - HTML string
 */
function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/500?text=${encodeURIComponent(product.name)}'">
            <div class="product-info">
                <span class="product-region">📍 ${product.region}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">₺${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Sepete Ekle
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Ürünleri sayfaya yükle
 */
function renderProducts() {
    productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

/**
 * Sepeti sil (click event)
 */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product);
        updateCart();
        
        // Animasyon efekti
        showNotification(`${product.name} sepete eklendi`);
    }
}

/**
 * Bildirim göster (toast)
 * @param {string} message - Mesaj
 */
function showNotification(message) {
    // Basit bir alert yerine, geliştirilmiş bildirim için
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2d5a3d;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 300;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

/**
 * Sepet kartını HTML'ye dönüştür
 * @param {Object} item - Sepet öğesi
 * @returns {string} - HTML string
 */
function createCartItem(item) {
    const itemTotal = (item.price * item.quantity).toFixed(2);
    
    return `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-header">
                <span class="cart-item-name">${item.name}</span>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Sil">🗑️</button>
            </div>
            <div class="cart-item-details">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">−</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" onchange="setQuantity(${item.id}, this.value)" min="1">
                    <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                </div>
                <span class="cart-item-price">₺${itemTotal}</span>
            </div>
        </div>
    `;
}

/**
 * Sepeti güncelle ve sayfada göster
 */
function updateCart() {
    const items = cart.getItems();
    
    // Badge güncelle
    const totalItems = cart.getTotalItems();
    cartBadge.textContent = totalItems;
    
    // Sepet içeriği
    if (items.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Sepetiniz boş</p>
                <p style="font-size: 0.85rem; margin-top: 0.5rem;">Ürün eklemek için "Sepete Ekle" düğmesini tıkla</p>
            </div>
        `;
    } else {
        cartContent.innerHTML = items.map(item => createCartItem(item)).join('');
    }
    
    // Fiyat hesapla
    const total = cart.getTotal();
    const subtotal = total; // Demo'da KDV ekledtirmiyoruz
    
    cartSubtotal.textContent = `₺${subtotal.toFixed(2)}`;
    cartTotal.textContent = `₺${total.toFixed(2)}`;
}

/**
 * Ürünü sepetten çıkar
 */
function removeFromCart(productId) {
    cart.removeItem(productId);
    updateCart();
    showNotification('Ürün sepetten çıkarıldı');
}

/**
 * Ürün adetini azalt
 */
function decreaseQuantity(productId) {
    cart.decreaseQuantity(productId);
    updateCart();
}

/**
 * Ürün adetini artır
 */
function increaseQuantity(productId) {
    cart.increaseQuantity(productId);
    updateCart();
}

/**
 * Ürün adetini ayarla
 */
function setQuantity(productId, quantity) {
    const numQuantity = parseInt(quantity);
    if (numQuantity > 0) {
        cart.setQuantity(productId, numQuantity);
        updateCart();
    }
}

/**
 * Sepeti aç/kapat
 */
function toggleCart() {
    cartPanel.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// ============================================
// 5. EVENT LİSTENERS
// ============================================

// Sepet butonuna tıkla
cartBtn.addEventListener('click', toggleCart);

// Sepeti kapat
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

// Klavye ESC tuşu ile kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartPanel.classList.contains('active')) {
        toggleCart();
    }
});

// Sepeti boşalt
clearCartBtn.addEventListener('click', () => {
    if (confirm('Sepeti tamamen boşaltmak istediğinizden emin misiniz?')) {
        cart.clear();
        updateCart();
        showNotification('Sepet boşaltıldı');
    }
});

// Siparişi tamamla (demo)
checkoutBtn.addEventListener('click', () => {
    if (cart.getTotalItems() === 0) {
        showNotification('Lütfen ürün ekleyin');
        return;
    }
    
    const total = cart.getTotal();
    alert(`
    📋 Sipariş Özeti
    ================
    
    Toplam Ürün: ${cart.getTotalItems()} adet
    Toplam Fiyat: ₺${total.toFixed(2)}
    
    ✅ Sipariş başarıyla alınmıştır!
    
    Bu demo sürümde ödeme entegrasyonu bulunmamaktadır.
    Gerçek bir uygulamada ödeme işlemi burada gerçekleşir.
    `);
    
    // Demo amaçlı sepeti temizle
    cart.clear();
    updateCart();
    toggleCart();
});

// ============================================
// 6. UYGULAMANI BAŞLATMA
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
    
    // Konsolda cookie örneği göster
    console.log('=====================================');
    console.log('📦 ANADOLU PEYNİRLERİ - Demo Uygulaması');
    console.log('=====================================');
    console.log('\n✅ Cookie Sepet Yapısı Örneği:');
    console.log(JSON.stringify(cart.getItems(), null, 2));
    console.log('\n💡 Cookie Yönetim Fonksiyonları:');
    console.log('- getCookie(name): Cookie değeri al');
    console.log('- setCookie(name, value, days): Cookie ayarla');
    console.log('- deleteCookie(name): Cookie sil');
    console.log('\n🛒 Sepet Yönetim Fonksiyonları:');
    console.log('- cart.addItem(product)');
    console.log('- cart.removeItem(productId)');
    console.log('- cart.increaseQuantity(productId)');
    console.log('- cart.decreaseQuantity(productId)');
    console.log('- cart.setQuantity(productId, quantity)');
    console.log('- cart.clear()');
    console.log('- cart.getTotalItems()');
    console.log('- cart.getTotal()');
    console.log('=====================================\n');
});
