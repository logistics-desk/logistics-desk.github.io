# KFUPM LOGISTICS

منصة لجدولة طلبات النقل والفعاليات، بأربع واجهات: المدير، والمنسق (الديسباتشر)، والمشرفون، وأمين المستودع.

GitHub يستضيف الصفحة فقط ولا يحفظ البيانات. الطلبات والرحلات والإعدادات تُحفظ في Firebase.

| الملف | الوظيفة |
|---|---|
| `index.html` | الصفحة كاملة |
| `config.js` | بيانات مشروع Firebase وحسابات الفئات الأربع |
| `store.js` | الربط بين الصفحة وFirebase |
| `manifest.json` والأيقونات | إضافة المنصة إلى شاشة الجوال كتطبيق |
| `firestore.rules` | صلاحيات القراءة والكتابة |

## 1. تجهيز Firebase

1. من https://console.firebase.google.com أنشئ مشروعًا جديدًا.
2. من **Authentication** فعّل طريقة الدخول **Email/Password**.
3. من **Authentication > Users** أضف أربعة حسابات. كلمة المرور لا تقل عن 6 خانات:
   - `manager@transport.example` للمدير
   - `dispatcher@transport.example` للمنسق
   - `supervisor@transport.example` للمشرفين
   - `warehouse@transport.example` لأمين المستودع
4. من **Firestore Database** أنشئ قاعدة بيانات في وضع الإنتاج (production mode). موقع التخزين لا يتغير بعد اختياره.
5. من **Firestore Database > Rules** الصق محتوى `firestore.rules` ثم اضغط **Publish**.
6. من **Project settings > Your apps** أضف تطبيق ويب، وانسخ `apiKey` و`authDomain` و`projectId` و`appId` إلى `config.js`.
7. من **Authentication > Settings** أوقف إنشاء الحسابات من المستخدمين (User actions > Enable create).

العناوين الأربعة معرّفات للدخول فقط، ولا تصلها رسائل. إن غيّرتها فغيّرها في `config.js` و`firestore.rules` وFirebase معًا.

## 2. النشر على GitHub Pages

1. ارفع الملفات إلى المستودع.
2. من **Settings > Pages** اختر **Deploy from a branch** ثم `main` والمجلد `/ (root)`.
3. من Firebase أضف نطاقك (`اسمك.github.io`) في **Authentication > Settings > Authorized domains**.

## الصلاحيات

- المنسق يكتب كل شيء. أمين المستودع يسجل وقت الوصول ووقت انتهاء التحميل فقط. المدير والمشرفون يقرؤون فقط. يفرض Firebase ذلك على الخادم.
- لشاشة العرض في موقع المشرفين افتح رابط الموقع مضافًا إليه `#today` وادخل بصفة المشرف مع تفعيل «تذكرني على هذا الجهاز».
- تغيير كلمة المرور من **Authentication > Users** في Firebase.
- قبل ملء `config.js` تعمل الصفحة للتجربة فقط ولا تحفظ شيئًا.
