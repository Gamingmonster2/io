# خطة العمل — to.com.ly

## قواعد ثابتة

1. **خطوة خطوة:** لكل موقع: (أ) حفظ المصدر، (ب) تحليل المنطق، (ج) إعادة تصميم، (د) نقل البيانات، (هـ) تحقق، (و) الانتقال للتالي.
2. **لا حذف قبل النقل:** أي نطاق قديم لا يُترك حتى يعمل نظيره على `to.com.ly` ويتحقق منه.
3. **نسخة أصلية محفوظة:** كل مصدر يُحفظ في `sites/<name>/source/` قبل أي تعديل.
4. **سقف اليوم:** حتى 10 مواقع اليوم، والباقي يُترك كما هو لحين أمر جديد («اكمل» / «اجدده»).
5. **إزالة الأسرار:** أي مفتاح API مضمن في الكود القديم يُشطب ولا يُنقل.

## الترتيب المبدئي

| # | الموقع القديم | النطاق الفرعي | التركيز | الحالة |
|---|---|---|---|---|
| 1 | f.com.ly | f.to.com.ly | فحص الغذاء والمضافات | **تم البناء محلياً** |
| 2 | p.com.ly | p.to.com.ly | تشخيص أعطال السيارات | **تم النقل (legacy)** |
| 3 | g.com.ly | g.to.com.ly | الجغرافيا / GeoPoint | **تم النقل (legacy)** |
| 4 | b.com.ly | b.to.com.ly | تصميم السوشيال | لم يبدأ (مُبقى) |
| 5 | s.com.ly | s.to.com.ly | QR و OCR | مؤجل (ميزانية) |
| 6 | u.com.ly | u.to.com.ly | ستوك three-dimensional | مؤجل (ميزانية) |
| 7 | n.com.ly | n.to.com.ly | صانع PWA | **تم النقل (legacy)** |
| 8 | h.com.ly | h.to.com.ly | الكتابة الصوتية | **تم النقل (legacy)** |
| 9 | i.com.ly | i.to.com.ly | المصروفات | **تم النقل (legacy)** |
| 10 | k.com.ly | k.to.com.ly | الموسوعة | لم يبدأ (مُجدَّد) |
| 11 | a.plc.ly | a.to.com.ly | أدوات A (مجموعة أدوات) | **تم النقل (legacy)** |
| 12 | r.com.ly | r.to.com.ly | حرب الدرونز 3D | **تم النقل (legacy)** |
| 13 | t.com.ly | t.to.com.ly | معالجة PDF والصور | **تم النقل (legacy)** |
| 14 | v.com.ly | v.to.com.ly | الموثق الآمن | **تم النقل (legacy)** |

> الترتيب بعد العاشر يُحدد عند وصولنا إليه.

## المراحل

- **المرحلة 0 (جارية):** الأساس المحلي — المستودع، الملفات، سحب وتحليل الموقع الأول.
- **المرحلة 1:** scaffold التطبيق ونظام التوجيه للنطاقات الفرعية.
- **المرحلة 2:** بناء قسم «الغذاء» (f) بالتصميم الجديد.
- **المرحلة 3:** تكرار النمط على p ثم g … حتى 10 مواقع.
- **المرحلة 4:** رفع المستودع (عام، مع إمكانية تحويله لخاص) والبناء على Cloudflare Pages وربط DNS wildcard.

## سجل النقل

| التاريخ | الموقع | ما تم | ملاحظات |
|---|---|---|---|
| 2026-12-16 | f.com.ly | سحب المصدر + تحليل + إعادة بناء | مفتاح Pixabay شُطب؛ البناء ناجح؛ اختُبر E120 |
| 2026-12-17 | p.com.ly, g.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب beacon/cookienotice |
| 2026-12-17 | h.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب gtag |
| 2026-12-17 | a.plc.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب cookienotice + cloudflareinsights؛ النطاق القديم يُترك |
| 2026-12-17 | n.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | لا أقسام تتبع مضافة |
| 2026-12-17 | i.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب cloudflareinsights |
| 2026-12-17 | r.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب cloudflareinsights |
| 2026-12-17 | t.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب cloudflareinsights؛ الوصف حدّثتُه لـ«معالجة PDF والصور» |
| 2026-12-17 | v.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker | شُطب cookienotice + cloudflareinsights؛ نُقلت كل ملفات سطح المكتب `.txt` إلى `raw-desktop/` |
| 2026-12-17 | المرحلة 1 | SEO: robots.txt + sitemap.xml + meta/OG/canonical + صفحتا «عن المنصة» و«تواصل/دعم» + تنقّل وتذييل مشترك | نُشر على io-to (3084da06) |
| 2026-12-18 | تحسين SEO+PWA للصفحات المنقولة (a g h i n p r t v) | manifest وأيقونات 192/512 وsw.js وcanonical وOG لكل صفحة + إصلاح توجيه Worker لكل المسارات + إصلاح تسجيل SW المعطوب | فُحصت في Chrome عبر chrome-devtools: صفر أخطاء console |
| 2026-12-22 | نظام المقالات | /articles و /articles/<slug> + 10 مقالات أولى لكل موقع منقول + SEO (عنوان/canonical/description) + إضافتها للـsitemap | فُحص في Chrome: صفر أخطاء، والمحتوى يظهر |
| 2026-12-22 | coin.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker + مقالة gold-price-basics | شُطب cookienotice + beacon + challenge-platform؛ فُحص في Chrome |
| 2026-12-22 | word.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker + مقالة dictionary-lookup-tips | شُطب cookienotice + beacon؛ فُحص في Chrome |
| 2026-12-22 | inbox.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker + مقالة inbox-zero-basics | شُطب cookienotice + beacon؛ فُحص في Chrome |
| 2026-12-22 | whisper.com.ly | نقل نسخة خفيفة (legacy) + توجيه Worker + مقالة speaking-fluency-tips | شُطب cookienotice + beacon؛ فُحص في Chrome |
| 2026-12-22 | ثنائي اللغة + 5 مقالات | تبديل عربي/EN للـhub والمقالات + 2 مقالات عربية و3 إنجليزية (700+ كلمة) + صور SVG تجريدية (بديل مؤقت؛ توليد الصور بالذكاء الاصطناعي متوقف لعدم وجود رصيد) + غلاف زجاجي MagicCard على صور المقالات | build ناجح؛ فُحص في Chrome بالوضعين: صفر أخطاء |
| 2026-12-22 | صور حقيقية + ظهور المقالات | استبدال صور SVG بـ5 صور فوتوغرافية حقيقية مجانية (Pexels/StockSnap CC0/rawpixel CC0) بلا أشخاص أو مخلوقات حية: عملات ذهبية، برطمان مال، فواكه مقطوعة، لوح قيادة سيارة، هاتف على طاولة + قسم «أحدث المقالات» في الرئيسية + مصغّرات صور لبطاقات الفهرس + رابط مقالات في التذييل | build ناجح؛ نُشر 3ae276c7؛ فحص Chrome: الصور تحمّل (200) وصفر أخطاء Console |
| 2026-12-22 | ربط المقالات بالمشاريع + الصفحات القانونية | فلترة المقالات حسب لغة الواجهة (عربي أولاً ثم English) وحسب المشروع عبر ?project=slug + شارات مقالات تحت بطاقات الرئيسية + قسم مقالات محقون في 13 موقع HTML منقول + قسم مقالات في تذييل تطبيق f + صفحة إخلاء مسؤولية جديدة (?page=disclaimer) مع روابط في القائمة/التذييل وقسم الإعلانات وروابط العمولة في الخصوصية | build ناجح؛ نُشر f6fdb476؛ فحص Chrome: ترتيب اللغات صحيح، ?project=coin يعرض مقالين فقط، قسم coin وf ظاهران، صفر أخطاء Console على 8 صفحات |
| 2026-12-28 | s.com.ly | حفظ المصدر الأصلي + نقل S-Scan (QR عبر html5-qrcode وOCR عبر Tesseract.js محلياً) + شطب 105KB أيقونات base64 واستبدالها بأيقونات PNG/manifest.webmanifest/sw.js + شطب Blogger/AdSense/beacon + canonical/OG وروابط الصفحات القانونية + مسار Worker | build ناجح؛ نُشر Pages + Worker؛ فُحص `s.to.com.ly` في Chrome: المكتبات محمّلة، manifest ثابت، صفر أخطاء Console |
| 2026-12-28 | u.com.ly | حفظ المصدر الأصلي + نقل U Stock Engine Pro (50 مجسماً Three.js + 20 باليتة + MediaRecorder) + شطب إعلانات AdSense (`ca-pub-2257563687323403`) وBlogger/beacon + canonical/OG وPWA + مسار Worker | build ناجح؛ نُشر Pages + Worker؛ فُحص `u.to.com.ly` في Chrome: THREE محمّل، صفر أخطاء Console |
| 2026-12-28 | n.com.ly.txt | مقارنة الملف المرفق بالمصدر المؤرشف `sites/n/source/index.html` | مطابق بايتاً ببايت (SHA-256)؛ لا تعديل مطلوب |
