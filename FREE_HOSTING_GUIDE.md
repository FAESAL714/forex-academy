# 🚀 دليل النشر المجاني الكامل - أكاديمية الفوركس

## 📋 الخدمات المجانية المستخدمة

| الخدمة | الاستخدام | الحد المجاني |
|-------|----------|-----------|
| **Vercel** | استضافة الموقع | ∞ (غير محدود) |
| **MongoDB Atlas** | قاعدة البيانات | 512MB |
| **Cloudinary** | تخزين الفيديوهات | 25GB |
| **GitHub** | إدارة الأكواد | ∞ (غير محدود) |

---

## 🎯 خطوات النشر المجاني

### المرحلة 1: إعداد GitHub

#### 1.1 إنشاء حساب GitHub (مجاني)
```bash
# زيارة https://github.com/signup
# إنشاء حساب جديد
```

#### 1.2 رفع المشروع إلى GitHub
```bash
cd /home/ubuntu/forex_academy

# إنشاء مستودع جديد
git init
git add .
git commit -m "Initial commit - Forex Academy"

# إضافة الـ remote
git remote add origin https://github.com/YOUR_USERNAME/forex_academy.git
git branch -M main
git push -u origin main
```

---

### المرحلة 2: إعداد MongoDB Atlas (مجاني)

#### 2.1 إنشاء حساب MongoDB
1. اذهب إلى https://www.mongodb.com/cloud/atlas
2. اضغط "Try Free"
3. أنشئ حساب جديد

#### 2.2 إنشاء Cluster مجاني
1. اختر "Shared Clusters" (مجاني)
2. اختر المنطقة الأقرب (مثل: Europe)
3. اسم الـ Cluster: `forex-academy`

#### 2.3 الحصول على Connection String
```
mongodb+srv://username:password@cluster.mongodb.net/forex_academy
```

---

### المرحلة 3: إعداد Cloudinary (مجاني)

#### 3.1 إنشاء حساب Cloudinary
1. اذهب إلى https://cloudinary.com/users/register/free
2. أنشئ حساب جديد
3. اختر "Media Management" كحالة الاستخدام

#### 3.2 الحصول على بيانات الاعتماد
```
Cloud Name: (من Dashboard)
API Key: (من Settings)
API Secret: (من Settings)
```

#### 3.3 إنشاء Upload Preset
1. اذهب إلى Settings → Upload
2. أضف Upload Preset جديد
3. الاسم: `forex_academy`
4. Mode: Unsigned
5. Save

---

### المرحلة 4: النشر على Vercel (مجاني)

#### 4.1 إنشاء حساب Vercel
1. اذهب إلى https://vercel.com/signup
2. اختر "Continue with GitHub"
3. وافق على الأذونات

#### 4.2 ربط المشروع
1. اضغط "New Project"
2. اختر المستودع `forex_academy`
3. اضغط "Import"

#### 4.3 إضافة متغيرات البيئة
في صفحة الإعدادات، أضف:

```
DATABASE_URL = mongodb+srv://username:password@cluster.mongodb.net/forex_academy
JWT_SECRET = your-random-secret-key-here
VITE_APP_ID = forex-academy
CLOUDINARY_CLOUD_NAME = your-cloud-name
CLOUDINARY_API_KEY = your-api-key
CLOUDINARY_API_SECRET = your-api-secret
```

#### 4.4 نشر المشروع
```bash
# Vercel سيقوم بـ:
# 1. بناء المشروع تلقائياً
# 2. نشره على خادم مجاني
# 3. إعطاؤك نطاق مجاني: your-project.vercel.app
```

---

## 🌐 النطاقات المجانية

### الخيار 1: Vercel Subdomain (مجاني تماماً)
```
https://forex-academy.vercel.app
```

### الخيار 2: نطاق مخصص مجاني (اختياري)
- استخدم **Freenom** للحصول على نطاق مجاني (.tk, .ml, .ga)
- ثم ربطه بـ Vercel

---

## 📊 الحدود المجانية

### Vercel
- ✅ استضافة غير محدودة
- ✅ نطاق فرعي مجاني
- ✅ HTTPS آمن
- ✅ CDN عالمي
- ⚠️ 100GB bandwidth/شهر

### MongoDB Atlas
- ✅ 512MB تخزين
- ✅ 100 اتصال متزامن
- ✅ لا توجد رسوم إضافية
- ⚠️ يجب تحديث البيانات كل 90 يوم

### Cloudinary
- ✅ 25GB تخزين
- ✅ 25GB bandwidth/شهر
- ✅ تحويلات غير محدودة
- ✅ دعم الفيديو الكامل

---

## 🔧 الخطوات التفصيلية للنشر

### 1. تحضير المشروع
```bash
cd /home/ubuntu/forex_academy

# تحديث package.json
npm install

# اختبار البناء محلياً
npm run build

# اختبار التشغيل
npm run start
```

### 2. رفع إلى GitHub
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 3. النشر على Vercel
```bash
# تثبيت Vercel CLI
npm i -g vercel

# تسجيل الدخول
vercel login

# نشر المشروع
vercel --prod
```

### 4. التحقق من الموقع
```
https://forex-academy.vercel.app
```

---

## 🎬 رفع الفيديوهات

### طريقة 1: عبر Dashboard Cloudinary
1. اذهب إلى https://cloudinary.com/console
2. اضغط "Upload"
3. اختر الفيديوهات
4. انتظر الرفع

### طريقة 2: عبر API
```bash
curl -X POST \
  https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/video/upload \
  -F "file=@video.mp4" \
  -F "upload_preset=forex_academy"
```

### طريقة 3: عبر التطبيق
```typescript
// استخدم videoUpload.ts من المشروع
import { uploadVideo } from './server/videoUpload';

const result = await uploadVideo(videoBuffer, 'lesson-1.mp4', 1);
console.log(result.secure_url); // رابط الفيديو
```

---

## 📱 اختبار الموقع

### اختبر الميزات التالية
- [ ] تسجيل الدخول
- [ ] عرض الدروس
- [ ] تشغيل الفيديوهات
- [ ] الاختبارات
- [ ] محاكاة التداول
- [ ] التحليلات
- [ ] المساعد الذكي

---

## 🔐 الأمان

### متغيرات البيئة الحساسة
- ✅ لا تضع أبداً في الأكواد
- ✅ استخدم متغيرات البيئة فقط
- ✅ لا تشارك الـ Secrets مع أحد

### تحديث كلمات المرور
```bash
# غير كلمات المرور بانتظام
# استخدم كلمات قوية (20+ حرف)
# فعّل المصادقة الثنائية
```

---

## 📈 المراقبة والصيانة

### مراقبة الأداء
- Vercel Analytics: https://vercel.com/analytics
- MongoDB Monitoring: https://cloud.mongodb.com
- Cloudinary Dashboard: https://cloudinary.com/console

### النسخ الاحتياطية
```bash
# MongoDB تقوم بنسخ احتياطية تلقائية
# Cloudinary تقوم بنسخ احتياطية تلقائية
# GitHub يحفظ جميع الأكواد
```

---

## 💡 نصائح للبقاء ضمن الحدود المجانية

### MongoDB
- استخدم الفهرسة الصحيحة
- احذف البيانات القديمة
- استخدم Aggregation بحذر

### Cloudinary
- ضغط الفيديوهات قبل الرفع
- استخدم التحويلات بحكمة
- احذف الفيديوهات غير المستخدمة

### Vercel
- استخدم ISR (Incremental Static Regeneration)
- قلل حجم الـ Bundle
- استخدم Dynamic Imports

---

## 🆘 استكشاف الأخطاء

### الخطأ: Build Failed
```bash
# تحقق من الأخطاء
vercel logs --tail

# تأكد من تثبيت المتطلبات
npm install

# امسح الـ Cache
npm run build -- --no-cache
```

### الخطأ: Database Connection
```bash
# تحقق من Connection String
# تأكد من IP Whitelist في MongoDB
# أضف 0.0.0.0/0 للسماح بجميع الـ IPs
```

### الخطأ: Cloudinary Upload
```bash
# تحقق من Upload Preset
# تأكد من Cloud Name صحيح
# تحقق من API Key والـ Secret
```

---

## 📞 الدعم

### روابط مفيدة
- Vercel Docs: https://vercel.com/docs
- MongoDB Docs: https://docs.mongodb.com
- Cloudinary Docs: https://cloudinary.com/documentation

### المجتمعات
- Vercel Community: https://github.com/vercel/vercel/discussions
- MongoDB Community: https://community.mongodb.com
- Cloudinary Community: https://support.cloudinary.com

---

## ✅ قائمة التحقق النهائية

- [ ] GitHub Repository جاهز
- [ ] MongoDB Atlas Cluster مُنشأ
- [ ] Cloudinary Account مُنشأ
- [ ] Vercel Project مُنشأ
- [ ] متغيرات البيئة مُضافة
- [ ] الموقع يعمل بدون أخطاء
- [ ] الفيديوهات تُرفع بنجاح
- [ ] الاختبارات تعمل
- [ ] المحاكاة تعمل
- [ ] التحليلات تعمل

---

## 🎉 النتيجة النهائية

```
✅ موقع مجاني تماماً
✅ نطاق دائم: forex-academy.vercel.app
✅ قاعدة بيانات مجانية: MongoDB Atlas
✅ تخزين فيديوهات مجاني: Cloudinary (25GB)
✅ استضافة مجانية: Vercel
✅ HTTPS آمن
✅ CDN عالمي
✅ لا توجد رسوم إضافية
```

---

**تم الإنشاء:** 23 أبريل 2026  
**الحالة:** ✅ جاهز للنشر المجاني
