# توجيه النطاقات إلى منصة `to.com.ly`

## الوضع الحالي بعد التنفيذ (Workers هو الموجّه للمشاريع الجديدة)
قررنا **الاعتماد على Workers Routes** لا على تعديل DNS، لأنه يوجد أصلاً route عام:
```
*.to.com.ly/*  →  to-main-hub
```
هذا يستقبل كل النطاقات الفرعية قبل أي origin. لذلك أضفنا Worker جديداً اسمه `to-pages-router` ومسارات أكثر تحديداً تتقدم على الـ wildcard:

```
to.com.ly/*      → to-pages-router
www.to.com.ly/*  → to-pages-router
f.to.com.ly/*    → to-pages-router
p.to.com.ly/*    → to-pages-router
g.to.com.ly/*    → to-pages-router
*.to.com.ly/*    → to-main-hub   (كما كان — المشاريع القديمة)
```

سلوك `to-pages-router`:
- `to.com.ly` و`www.to.com.ly` → `https://io-to.pages.dev/`
- `f.to.com.ly` → `https://io-to.pages.dev/?app=f`
- `p.to.com.ly` → `https://io-to.pages.dev/legacy/p/`
- `g.to.com.ly` → `https://io-to.pages.dev/legacy/g/`
- أي ملف `/assets/...` يُمرَّر بنفس المسار إلى Pages حتى تعمل الواجهة.

ملفات الـ Worker في `workers/to-pages-router/` (`wrangler.toml` + `src/index.js`). نُشر بـ:
```
npx wrangler@4 deploy --config wrangler.toml
```

**لم يتغير DNS:** الأربع A records و`*.to.com.ly → gamingmonster2.github.io` و`www → ghs.google.com` وكل سجلات NS تركت كما هي. هذا يحفظ الروابط القديمة.

## ما تم تنفيذه برمجياً حتى الآن
- النشر على Cloudflare Pages: مشروع `io-to` على `https://io-to.pages.dev`.
- ملف `_redirects` داخل `app/public/` للسماح بفتح مسارات SPA مباشرة.
- توجيه حسب اسم المضيف في `App.tsx`:
  - `f.to.com.ly` (أو `f.com.ly` ما دام مملوكاً) يفتح تطبيق فاحص الغذاء مباشرة.
  - `p.to.com.ly` / `g.to.com.ly` يحوّلان تلقائياً إلى `/legacy/p/` و`/legacy/g/`.
  - أي نطاق فرعي غير منقول بعد يعرض بطاقة المشروع بدل صفحة فارغة.
- **لم أغيّر أي DNS ولم أضف Custom Domain بعد.** هذا يتم من لوحة Cloudflare أو عندك في مسجّل النطاق.

## طريقة بديلة (غير مطبقة الآن): DNS + Custom domains
الأقسام التالية توضح كيف كان يمكن الوصول للنتيجة عبر DNS وCustom domains لو اخترنا ذلك. هي للعلم فقط؛ لا تنفذها الآن لأن Workers يتولى التوجيه بالفعل.

## القاعدة الأساسية: استخدم الاثنين معاً
`Custom domain` هو الربط داخل مشروع Pages، و`DNS` هو إخبار المتصفح أين يذهب.
لا يكفي CNAME وحده: إذا أنشأت CNAME إلى `io-to.pages.dev` دون إضافة النطاق من **Workers & Pages > io-to > Custom domains** ستحصل على `522`.
إذا كان النطاق منطقة (Zone) داخل نفس حساب Cloudflare، فإن إضافة Custom domain من اللوحة تنشئ سجل CNAME تلقائياً.

## 1) النطاق الأساسي `to.com.ly` (Apex)
- يجب أن يكون `to.com.ly` مضافاً كـ Zone في **نفس حساب Cloudflare** الذي فيه مشروع Pages.
- في مسجّل النطاق، وجّه nameservers إلى Cloudflare (إن لم تكن موجهة مسبقاً).
- ثم: `Workers & Pages` > `io-to` > `Custom domains` > `Set up a custom domain`:
  - أضف `to.com.ly` (ويُستحسن `www.to.com.ly` أيضاً).
- Cloudflare ينشئ تلقائياً `CNAME @ -> io-to.pages.dev`.
- **لا تضع سجلات A يدوياً**؛ apex مع Pages يعمل عبر Cloudflare CNAME flattening.

## 2) النطاقات الفرعية للمشاريع (Subdomains)
من نفس الصفحة أضف كل نطاق فرعي تريد تشغيله:
```
f.to.com.ly    -> جاهز (تطبيق F)
p.to.com.ly    -> جاهز (ينتقل إلى /legacy/p/)
g.to.com.ly    -> جاهز (ينتقل إلى /legacy/g/)
```
- إن كانت Zone على Cloudflare: السجل يُضاف تلقائياً.
- إن كان DNS عند مسجّل آخر: أضف يدوياً `CNAME` باسم `f` / `p` / `g` والقيمة `io-to.pages.dev` **بعد** ربطه في Pages.
- يمكن أيضاً إضافة `*.to.com.ly` كـ Custom domain إن أردت تغطية كل الحروف دفعة واحدة، لكن الإضافة الصريحة أوضح وأسهل متابعة.

## 3) النطاقات القديمة التي تنتهي (`f.com.ly`, `p.com.ly`, `g.com.ly`, ...)
الأفضل لها **إعادة توجيه 301** إلى النطاق الجديد بدل جعلها نسخة مكرّرة من Pages:
```
f.com.ly  -> https://f.to.com.ly/
p.com.ly  -> https://p.to.com.ly/
g.com.ly  -> https://g.to.com.ly/
```
- إن كانت مناطق على Cloudflare استخدم `Bulk Redirects` أو `Redirect Rules` مع `301`.
- إن لم تكن، استخدم ميزة إعادة التوجيه عند المسجّل.
- هذا يعمل فقط ما دمت تملك النطاق. بعد انتهائه لا يمكنك التحكم به، لذلك لا تُجدّد إلا النطاقات المقرر الاحتفاظ بها.

## ملاحظات مهمة
- انتبه للفرق بين معاينة `*.pages.dev` والنطاق المخصص: النطاق المخصص يخدم **نشر الإنتاج** على الفرع `main`.
- لا تحذف سجل CNAME الخاص بـ Pages قبل إزالة الـ Custom domain من اللوحة.
- بعد إضافة النطاق، انتظر دقائق حتى يصدر Cloudflare شهادة TLS ويظهر الموقع.
- روابط `*.to.com.ly` القديمة (`bukhari`, `fatwa`, `sky`, `ck`, ...) تعمل كما هي ولا يجب توجيهها إلى هذا المشروع.
