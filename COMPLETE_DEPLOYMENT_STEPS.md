# 📚 تعليمات النشر الشاملة - خطوة بخطوة

**اقرأ هذا الملف بالكامل قبل البدء!**

---

# ✅ الجزء الأول: إنشاء الحسابات (15 دقيقة)

## 🔴 الخطوة 1: إنشاء حساب GitHub

### 1.1 افتح الرابط
```
https://github.com/signup
```

### 1.2 ملء النموذج
```
Username (اسم المستخدم): 
  مثال: ahmed-forex
  ⚠️ لا تستخدم مسافات أو رموز غريبة

Email (البريد الإلكتروني):
  مثال: ahmed@gmail.com
  ⚠️ استخدم بريد حقيقي

Password (كلمة المرور):
  مثال: MySecurePassword123!@#
  ⚠️ استخدم كلمة قوية (أرقام + أحرف + رموز)
```

### 1.3 اضغط "Create account"

### 1.4 تحقق من البريد الإلكتروني
- ستصل رسالة من GitHub
- اضغط على الرابط للتحقق
- ✅ حسابك جاهز

---

## 🔴 الخطوة 2: إنشاء حساب MongoDB (قاعدة البيانات)

### 2.1 افتح الرابط
```
https://www.mongodb.com/cloud/atlas
```

### 2.2 اضغط "Try Free"

### 2.3 ملء البيانات
```
First Name: أحمد
Last Name: محمد
Email: ahmed@gmail.com (نفس البريد)
Password: MySecurePassword123!@#
```

### 2.4 اختر "I agree to the terms"
- ثم اضغط "Create account"

### 2.5 تحقق من البريد
- افتح البريد
- اضغط على الرابط

### 2.6 إنشاء Cluster (قاعدة البيانات)
```
1. اختر "Shared Clusters" (مجاني)
2. اختر المنطقة: Europe
3. اسم الـ Cluster: forex-academy
4. اضغط "Create Cluster"
5. انتظر 5 دقائق حتى ينتهي
```

### 2.7 الحصول على Connection String
```
1. اضغط "Connect"
2. اختر "Connect your application"
3. انسخ الرابط (يبدأ بـ mongodb+srv://)
4. احفظه في ملف نصي
```

**مثال الرابط:**
```
mongodb+srv://username:password@cluster0.mongodb.net/forex_academy
```

---

## 🔴 الخطوة 3: إنشاء حساب Cloudinary (تخزين الفيديوهات)

### 3.1 افتح الرابط
```
https://cloudinary.com/users/register/free
```

### 3.2 اختر "Sign up with Email"

### 3.3 ملء البيانات
```
Full Name: أحمد محمد
Email: ahmed@gmail.com
Password: MySecurePassword123!@#
```

### 3.4 اضغط "Create Account"

### 3.5 تحقق من البريد
- افتح البريد
- اضغط على الرابط

### 3.6 احصل على البيانات
```
1. اذهب إلى Dashboard
2. ابحث عن:
   - Cloud Name (مثال: dh5xxxxxxx)
   - API Key (مثال: 123456789)
   - API Secret (مثال: abcdefghijk)
3. احفظها في ملف نصي
```

---

## 🔴 الخطوة 4: إنشاء حساب Vercel (استضافة الموقع)

### 4.1 افتح الرابط
```
https://vercel.com/signup
```

### 4.2 اختر "Continue with GitHub"

### 4.3 اضغط "Authorize Vercel"

### 4.4 ملء البيانات
```
Email: ahmed@gmail.com
Name: أحمد محمد
```

### 4.5 اضغط "Create Account"

✅ **حسابك جاهز الآن!**

---

# ✅ الجزء الثاني: رفع الأكواس (10 دقائق)

## 🔴 الخطوة 5: رفع المشروع إلى GitHub

### 5.1 افتح Terminal (سطر الأوامر)

**في Windows:**
- اضغط `Win + R`
- اكتب `cmd`
- اضغط Enter

**في Mac:**
- اضغط `Cmd + Space`
- اكتب `Terminal`
- اضغط Enter

**في Linux:**
- اضغط `Ctrl + Alt + T`

### 5.2 انتقل إلى مجلد المشروع
```bash
cd /home/ubuntu/forex_academy
```

### 5.3 إعداد Git
```bash
git config --global user.name "أحمد محمد"
git config --global user.email "ahmed@gmail.com"
```

### 5.4 إنشاء مستودع جديد
```bash
git init
```

### 5.5 إضافة جميع الملفات
```bash
git add .
```

### 5.6 حفظ التغييرات
```bash
git commit -m "Initial commit - Forex Academy Platform"
```

### 5.7 إضافة الـ Remote
**استبدل YOUR_USERNAME باسم المستخدم الخاص بك:**

```bash
git remote add origin https://github.com/YOUR_USERNAME/forex_academy.git
```

مثال:
```bash
git remote add origin https://github.com/ahmed-forex/forex_academy.git
```

### 5.8 رفع الأكواس
```bash
git branch -M main
git push -u origin main
```

**ستطلب منك:**
- اسم المستخدم: YOUR_USERNAME
- كلمة المرور: استخدم Personal Access Token

**كيفية الحصول على Personal Access Token:**
1. اذهب إلى: https://github.com/settings/tokens
2. اضغط "Generate new token"
3. اختر "repo" و "admin:repo_hook"
4. اضغط "Generate token"
5. انسخ الرمز
6. الصقه في Terminal كـ كلمة مرور

✅ **الأكواس رُفعت بنجاح!**

---

# ✅ الجزء الثالث: النشر على Vercel (5 دقائق)

## 🔴 الخطوة 6: ربط المشروع بـ Vercel

### 6.1 اذهب إلى Vercel
```
https://vercel.com/dashboard
```

### 6.2 اضغط "New Project"

### 6.3 اختر المستودع
```
اختر: forex_academy
اضغط: "Import"
```

### 6.4 إضافة متغيرات البيئة
**اضغط على "Environment Variables"**

أضف هذه المتغيرات واحداً تلو الآخر:

#### المتغير الأول:
```
Name: DATABASE_URL
Value: mongodb+srv://username:password@cluster.mongodb.net/forex_academy
```

#### المتغير الثاني:
```
Name: JWT_SECRET
Value: MyRandomSecretKey123456789012345
```

#### المتغير الثالث:
```
Name: VITE_APP_ID
Value: forex-academy
```

#### المتغير الرابع:
```
Name: CLOUDINARY_CLOUD_NAME
Value: dh5xxxxxxx (من Cloudinary)
```

#### المتغير الخامس:
```
Name: CLOUDINARY_API_KEY
Value: 123456789 (من Cloudinary)
```

#### المتغير السادس:
```
Name: CLOUDINARY_API_SECRET
Value: abcdefghijk (من Cloudinary)
```

### 6.5 اضغط "Deploy"

**انتظر 2-3 دقائق حتى ينتهي البناء**

✅ **الموقع مباشر الآن!**

---

# ✅ الجزء الرابع: الحصول على رابط الموقع (1 دقيقة)

## 🔴 الخطوة 7: نسخ رابط الموقع

### 7.1 بعد انتهاء البناء
- ستجد رابط مثل:
```
https://forex-academy.vercel.app
```

### 7.2 انسخ الرابط
- هذا هو موقعك الدائم!
- شاركه مع أي شخص

---

# ✅ الجزء الخامس: رفع الفيديوهات (10 دقائق)

## 🔴 الخطوة 8: رفع الفيديوهات على Cloudinary

### 8.1 اذهب إلى Cloudinary
```
https://cloudinary.com/console
```

### 8.2 اضغط "Upload"

### 8.3 اختر الفيديوهات
- اختر ملفات الفيديو من جهازك
- يمكنك اختيار عدة ملفات معاً

### 8.4 انتظر الرفع
- سيظهر شريط تقدم
- لا تغلق الصفحة

### 8.5 احصل على رابط الفيديو
- بعد الرفع، انسخ الرابط
- استخدمه في الدروس

---

# ✅ الجزء السادس: التحقق من الموقع (5 دقائق)

## 🔴 الخطوة 9: اختبار الموقع

### 9.1 افتح الموقع
```
https://forex-academy.vercel.app
```

### 9.2 اختبر الميزات
```
✅ هل الصفحة تحمل بسرعة؟
✅ هل يمكنك تسجيل الدخول؟
✅ هل تظهر الدروس؟
✅ هل الفيديوهات تعمل؟
✅ هل الاختبارات تعمل؟
```

### 9.3 إذا كان هناك مشكلة
```
1. اذهب إلى Vercel Dashboard
2. اضغط على المشروع
3. اذهب إلى "Deployments"
4. اضغط على الـ Deployment الأخير
5. اضغط "Logs" لرؤية الأخطاء
```

---

# 📋 ملخص سريع

| الخطوة | الوقت | الحالة |
|------|-------|--------|
| 1. GitHub | 2 دقيقة | ✅ |
| 2. MongoDB | 5 دقائق | ✅ |
| 3. Cloudinary | 3 دقائق | ✅ |
| 4. Vercel | 2 دقائق | ✅ |
| 5. رفع الأكواس | 3 دقائق | ✅ |
| 6. النشر | 5 دقائق | ✅ |
| 7. الفيديوهات | 10 دقائق | ✅ |
| **المجموع** | **30 دقيقة** | ✅ |

---

# 🎯 النتيجة النهائية

بعد 30 دقيقة ستحصل على:

```
✅ موقع مباشر: https://forex-academy.vercel.app
✅ قاعدة بيانات: MongoDB Atlas (مجاني)
✅ تخزين فيديوهات: Cloudinary (25GB مجاني)
✅ HTTPS آمن
✅ CDN عالمي
✅ 0 تكاليف
```

---

# 🆘 المشاكل الشائعة والحلول

## ❌ المشكلة: "Build Failed"

### الحل:
```
1. اذهب إلى Vercel Logs
2. ابحث عن رسالة الخطأ
3. تأكد من متغيرات البيئة صحيحة
4. تأكد من Connection String صحيح
5. جرب مرة أخرى
```

---

## ❌ المشكلة: "Database Connection Error"

### الحل:
```
1. اذهب إلى MongoDB Dashboard
2. اختر "Network Access"
3. أضف IP: 0.0.0.0/0
4. انتظر دقيقة
5. جرب مرة أخرى
```

---

## ❌ المشكلة: "الموقع لا يحمل"

### الحل:
```
1. افتح المتصفح (F12)
2. اذهب إلى Console
3. ابحث عن الأخطاء الحمراء
4. انسخ الخطأ
5. ابحث عنه في Google
```

---

# ✨ نصائح مهمة

✅ **احفظ كل البيانات** - في ملف نصي آمن  
✅ **لا تشارك الـ Secrets** - مع أحد  
✅ **استخدم كلمات قوية** - 20+ حرف  
✅ **فعّل المصادقة الثنائية** - في كل حساب  
✅ **راقب الاستخدام** - تأكد من عدم تجاوز الحدود  

---

# 📞 الدعم

إذا واجهت مشكلة:

1. **اقرأ الخطأ بتركيز** - غالباً يخبرك بالمشكلة
2. **ابحث في Google** - عن رسالة الخطأ
3. **اطلب مساعدة** - في المجتمعات

---

**تم الإنشاء:** 23 أبريل 2026  
**الحالة:** ✅ جاهز للنشر الفوري
