# Menu Viewer Application

Web đơn giản để hiển thị Menu của các cửa hàng dưới dạng hình ảnh, tương thích hoàn hảo với mobile và desktop. Dùng để thay thế Google Drive khi share file qua QR code.

## 🌟 Tính năng

- ✅ **Hiển thị Menu toàn màn hình** - Ảnh menu đẹp, chất lượng cao
- ✅ **Responsive 100%** - Tự động tương thích điện thoại, tablet, máy tính
- ✅ **Nhiều Routes riêng biệt** - Mỗi cửa hàng có link riêng
- ✅ **Loading animation** - Hiệu ứng load đẹp mắt
- ✅ **Tốc độ nhanh** - Tối ưu hiệu năng

## 📱 Routes cho các cửa hàng

Sau khi deploy lên Netlify, bạn sẽ có các links:

### Sử dụng Query Parameter:
1. **Boutique Cafe**: `https://your-site.netlify.app/?shop=boutique`
2. **Onsen Coffee**: `https://your-site.netlify.app/?shop=onsen`
3. **T_Breeze Coffee**: `https://your-site.netlify.app/?shop=tbreeze`

### Sử dụng Path:
1. **Boutique Cafe**: `https://your-site.netlify.app/boutique`
2. **Onsen Coffee**: `https://your-site.netlify.app/onsen`
3. **T_Breeze Coffee**: `https://your-site.netlify.app/tbreeze`

Mỗi link hiển thị menu của cửa hàng tương ứng, hoàn hảo để tạo QR code riêng biệt.

## 📂 Cấu trúc thư mục

```
Menu_AA/
├── index.html
├── script.js
├── styles.css
├── netlify.toml
├── README.md
└── Merchant/
    ├── Boutique Cafe/
    │   ├── Menu_Boutique Cafe.jpg
    │   └── QR_Boutique Cafe.jpg
    ├── Onsen Coffee/
    │   ├── Menu_Onsen Coffee.jpg
    │   └── QR_Onsen Coffee.jpg
    └── T_Breeze Coffee/
        ├── Menu_Tbreeze Coffee.jpg
        └── QR_T_Breeze Coffee.jpg
```

## 🚀 Deploy lên Netlify

### Cách 1: Drag & Drop (Đơn giản nhất)

1. Vào [Netlify Drop](https://app.netlify.com/drop)
2. Kéo thả toàn bộ thư mục project
3. Xong! URL sẽ có dạng: `https://your-site-name.netlify.app`

### Cách 2: Từ GitHub

1. Push code lên GitHub
2. Vào Netlify Dashboard → New site from Git
3. Chọn repository
4. Deploy settings để mặc định
5. Click "Deploy site"

### Cách 3: Netlify CLI

```bash
# Cài đặt Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

## � Thêm cửa hàng mới

1. Tạo thư mục mới trong `Merchant/` với tên cửa hàng
2. Thêm ảnh menu với định dạng: `Menu_[Tên cửa hàng].jpg`
3. Cập nhật `script.js` để thêm cấu hình shop mới:

```javascript
const SHOP_CONFIG = {
    // Thêm shop mới
    'ten-shop': {
        name: 'Tên Shop Hiển Thị',
        menuImage: 'Merchant/Tên Thư Mục/Menu_TenFile.jpg'
    }
};
```

4. Cập nhật `AVAILABLE_SHOPS` để hiển thị trong danh sách:

```javascript
const AVAILABLE_SHOPS = [
    { key: 'ten-shop', name: 'Tên Shop Hiển Thị' }
];
```

## 📱 Tạo QR Code

Sau khi deploy, sử dụng các tool này để tạo QR code:

- [QR Code Generator](https://www.qr-code-generator.com/)
- [QRCode Monkey](https://www.qrcode-monkey.com/)
- [Free QR](https://www.free-qr.com/)

Paste link vào (ví dụ: `https://your-site.netlify.app/?shop=boutique`) và tạo QR code.

## 📝 License

MIT License - Tự do sử dụng và chỉnh sửa.
## 🎨 Tùy chỉnh màu Loading

Trong file `styles.css`, dòng 32-33:

```css
.loading-screen {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

Thay đổi màu gradient theo ý bạn.

## 🌐 Tương thích trình duyệt

- ✅ Chrome/Edge (Mobile & Desktop)
- ✅ Safari (iOS & macOS)
- ✅ Firefox (Mobile & Desktop)
- ✅ Samsung Internet
- ✅ UC Browser

## 📄 License

MIT License - Tự do sử dụng cho mọi mục đích.

---

**Built by VuDangKhoa** | Dành cho Alpha Asimov Documentation