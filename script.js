/* ===================================
   Menu Viewer - Alpha Asimov
   Hiển thị menu theo tên shop
   =================================== */

// Cấu hình các shop và đường dẫn ảnh menu + QR
const SHOP_CONFIG = {
    'boutique': {
        name: 'Boutique Cafe',
        menuImage: 'Merchant/Boutique Cafe/Menu_Boutique Cafe.jpg',
        qrImage: 'Merchant/Boutique Cafe/QR_Boutique Cafe.jpg'
    },
    'boutique-cafe': {
        name: 'Boutique Cafe',
        menuImage: 'Merchant/Boutique Cafe/Menu_Boutique Cafe.jpg',
        qrImage: 'Merchant/Boutique Cafe/QR_Boutique Cafe.jpg'
    },
    'onsen': {
        name: 'Onsen Coffee',
        menuImage: 'Merchant/Onsen Coffee/Menu_Onsen Coffee.jpg',
        qrImage: 'Merchant/Onsen Coffee/QR_Onsen Coffee.jpg'
    },
    'onsen-coffee': {
        name: 'Onsen Coffee',
        menuImage: 'Merchant/Onsen Coffee/Menu_Onsen Coffee.jpg',
        qrImage: 'Merchant/Onsen Coffee/QR_Onsen Coffee.jpg'
    },
    'tbreeze': {
        name: 'T_Breeze Coffee',
        menuImage: 'Merchant/T_Breeze Coffee/Menu_Tbreeze Coffee.jpg',
        qrImage: 'Merchant/T_Breeze Coffee/QR_T_Breeze Coffee.jpg'
    },
    't-breeze': {
        name: 'T_Breeze Coffee',
        menuImage: 'Merchant/T_Breeze Coffee/Menu_Tbreeze Coffee.jpg',
        qrImage: 'Merchant/T_Breeze Coffee/QR_T_Breeze Coffee.jpg'
    },
    't_breeze': {
        name: 'T_Breeze Coffee',
        menuImage: 'Merchant/T_Breeze Coffee/Menu_Tbreeze Coffee.jpg',
        qrImage: 'Merchant/T_Breeze Coffee/QR_T_Breeze Coffee.jpg'
    }
};

// Danh sách shop để hiển thị khi có lỗi
const AVAILABLE_SHOPS = [
    { key: 'boutique', name: 'Boutique Cafe' },
    { key: 'onsen', name: 'Onsen Coffee' },
    { key: 'tbreeze', name: 'T_Breeze Coffee' }
];

/* ===================================
   Initialize on Page Load
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    initMenuViewer();
});

/* ===================================
   Menu Viewer Initialization
   =================================== */

function initMenuViewer() {
    const shopKey = getShopFromURL();
    
    if (shopKey && SHOP_CONFIG[shopKey]) {
        loadMenu(shopKey);
    } else {
        showError();
    }
}

/* ===================================
   Get Shop from URL
   Hỗ trợ: ?shop=boutique hoặc /boutique
   =================================== */

function getShopFromURL() {
    // Kiểm tra query parameter: ?shop=boutique
    const urlParams = new URLSearchParams(window.location.search);
    let shop = urlParams.get('shop');
    
    if (shop) {
        return shop.toLowerCase().trim();
    }
    
    // Kiểm tra path: /boutique
    const path = window.location.pathname.substring(1).toLowerCase().trim();
    if (path && path !== 'index.html') {
        return path;
    }
    
    return null;
}

/* ===================================
   Load Menu Image
   =================================== */

function loadMenu(shopKey) {
    const config = SHOP_CONFIG[shopKey];
    if (!config) {
        showError();
        return;
    }
    
    const menuImage = document.getElementById('menu-image');
    const qrImage = document.getElementById('qr-image');
    const qrSection = document.getElementById('qr-section');
    const shopName = document.getElementById('shop-name');
    const errorMessage = document.getElementById('error-message');
    
    if (!menuImage) return;
    
    // Hiển thị tên shop
    if (shopName) {
        shopName.textContent = config.name;
    }
    
    // Ẩn error message
    if (errorMessage) {
        errorMessage.classList.add('hidden');
    }
    
    // Set menu image source
    menuImage.style.opacity = '0';
    menuImage.src = config.menuImage;
    
    // Set QR image source
    if (qrImage && config.qrImage) {
        qrSection.style.display = 'block';
        qrImage.style.opacity = '0';
        qrImage.src = config.qrImage;
        
        qrImage.onload = () => {
            qrImage.style.transition = 'opacity 0.5s ease';
            qrImage.style.opacity = '1';
        };
        
        qrImage.onerror = () => {
            console.error('Failed to load QR image:', config.qrImage);
            qrSection.style.display = 'none';
        };
    } else if (qrSection) {
        qrSection.style.display = 'none';
    }
    
    // Track loading
    let hasLoaded = false;
    
    // Image onload
    menuImage.onload = () => {
        if (!hasLoaded) {
            hasLoaded = true;
            menuImage.style.transition = 'opacity 0.5s ease';
            menuImage.style.opacity = '1';
            hideLoadingScreen();
        }
    };
    
    // Image onerror
    menuImage.onerror = () => {
        if (!hasLoaded) {
            hasLoaded = true;
            console.error('Failed to load menu image:', config.menuImage);
            showError();
            hideLoadingScreen();
        }
    };
    
    // Timeout fallback (5s)
    setTimeout(() => {
        if (!hasLoaded) {
            hasLoaded = true;
            menuImage.style.opacity = '1';
            hideLoadingScreen();
        }
    }, 5000);
    
    // Update page title
    document.title = `Menu - ${config.name}`;
}

/* ===================================
   Show Error Message
   =================================== */

function showError() {
    const errorMessage = document.getElementById('error-message');
    const menuImage = document.getElementById('menu-image');
    const qrSection = document.getElementById('qr-section');
    const shopHeader = document.getElementById('shop-header');
    const shopList = document.getElementById('shop-list');
    
    if (menuImage) {
        menuImage.style.display = 'none';
    }
    
    if (qrSection) {
        qrSection.style.display = 'none';
    }
    
    if (shopHeader) {
        shopHeader.style.display = 'none';
    }
    
    if (errorMessage) {
        errorMessage.classList.remove('hidden');
    }
    
    // Hiển thị danh sách shop
    if (shopList) {
        shopList.innerHTML = AVAILABLE_SHOPS.map(shop => 
            `<li><a href="?shop=${shop.key}">${shop.name}</a></li>`
        ).join('');
    }
    
    hideLoadingScreen();
    document.title = 'Menu Viewer - Alpha Asimov';
}

/* ===================================
   Helper Functions
   =================================== */

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
        loadingScreen.classList.add('hidden');
    }
}

/* ===================================
   Error Handling
   =================================== */

window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
    hideLoadingScreen();
});