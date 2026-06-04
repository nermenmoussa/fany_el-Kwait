# اكسبرت هوم سيتب الكويت - موقع Next.js

## 📱 رقم التليفون: 92220730

## 🚀 تشغيل المشروع

### تثبيت المتطلبات
```bash
npm install
```

### تشغيل بيئة التطوير (Next.js فقط)
```bash
npm run dev
```
الموقع يفتح على: http://localhost:3000

### تشغيل السيرفر Node.js
```bash
npm run server
```
API على: http://localhost:3001

### تشغيل كليهما معاً
```bash
npm install -g concurrently
npm run dev:all
```

### بناء الموقع للإنتاج
```bash
npm run build
npm start
```

## 📁 هيكل المشروع

```
├── app/
│   ├── layout.tsx       # Layout الرئيسي
│   ├── page.tsx         # الصفحة الرئيسية
│   └── globals.css      # CSS المشترك
├── components/
│   ├── Navbar.tsx       # القائمة العلوية
│   ├── Hero.tsx         # القسم الرئيسي
│   ├── Stats.tsx        # الإحصائيات
│   ├── Services.tsx     # الخدمات
│   ├── About.tsx        # من نحن
│   ├── Reviews.tsx      # آراء العملاء
│   ├── Contact.tsx      # تواصل معنا
│   ├── Footer.tsx       # الفوتر
│   └── FloatingButtons.tsx  # أزرار عائمة
└── server/
    └── index.js         # Node.js API Server
```

## 🎨 الألوان المستخدمة
- أزرق رئيسي: #1a6fb5
- أزرق فاتح: #3d8fd6
- ذهبي: #f59e0b
- خلفية: #f0f7ff

## 📞 API Endpoints
- POST /api/contact - إرسال نموذج التواصل
- GET /api/health - فحص حالة السيرفر
