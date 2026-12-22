import type { Article } from "./articles";

// مقالات طويلة (700+ كلمة) بفقرات قصيرة جداً.
export const EXTRA_ARTICLES: Article[] = [
  {
    slug: "gold-vs-silver-vs-dollar",
    project: "coin",
    title: "الذهب أم الفضة أم الدولار: أين تحفظ قيمتك؟",
    desc: "مقارنة هادئة بين الذهب والفضة والدولار: ماذا يحفظ القيمة فعلاً، ومتى يخسر كل واحد منها.",
    date: "2026-12-22",
    minutes: 5,
    image: "/articles/gold-silver-dollar.jpg",
    body: `السؤال القديم: أضع مالي في الذهب أم الفضة أم الدولار؟ لا توجد إجابة واحدة، لأن كل واحد منها يحل مشكلة مختلفة.

## القاعدة أولاً
لا تحفظ كل قيمتك في شيء واحد.

التنويع ليس ترفاً. لكل أصل وقت يكون فيه الأفضل، ووقت يكون فيه الأسوأ. ومن يحتفظ بكل شيء في نوع واحد يربط مستقبله بحالة واحدة.

## الذهب: الملاذ الثقيل
الذهب يحفظ القوة الشرائية على المدى الطويل جداً.
- عبر عقود طويلة: يقاوم التضخم أكثر من العملات.
- وقت الخوف: يرتفع غالباً عندما تقلق الأسواق.
- لكنه لا يدرّ إيراداً: القطعة تبقى قطعة.
- وتكلفة الشراء والبيع (المصنعية والفرق) تأكل جزءاً من العائد.
يناسب: من يريد حفظ جزء من مدخراته لسنوات طويلة ولا يحتاجه غداً.

## الفضة: الذهب مع تقلبات أكثر
الفضة تتحرك مثل الذهب، لكن بعقلية أغرب.
- حجم سوقها أصغر، فسعرها يتأرجح أكثر.
- نصف طلبها صناعي (إلكترونيات، ألواح شمسية)، فيتأثر بالاقتصاد أكثر.
- سعر الجرام أرخص، فسهل أن يبدأ بها من ميزانيته صغيرة.
يناسب: من يتحمل التقلب ويريد تنويعاً إضافياً، لا من يبحث عن الاستقرار.

## الدولار: السيولة
الدولار ليس "حفظاً" بالمعنى الحقيقي، بل وسيلة:
- مناسب للمصروف القريب والطوارئ (3 إلى 6 أشهر من مصاريفك).
- في بلد يعتمد على الدولار عملياً للاستيراد، هو المرجع الذي تقاس به الأسعار.
- لكنه يخسر قيمته الشرائية تدريجياً مع التضخم.
يناسب: كل شيء تحتاجه خلال سنة، لا ما تريد حفظه لعشر.

## مقارنة سريعة
- استقرار السعر: الذهب ثم الدولار ثم الفضة.
- احتمال نمو سعري: الفضة ثم الذهب ثم الدولار (على المدى القصير).
- الإدرار: لا شيء منها يدرّ إيراداً (إلا إذا وظفتها تجارياً).
- السيولة اليومية: الدولار.

## أخطاء شائعة
- شراء المشغولات (الخواتم) كاستثمار: المصنعية تضيع عند البيع.
- الشراء في قمة حماس السعر: اشترِ بخطة شهرية لا باندفاع.
- الاعتقاد أن الفضة "بديل رخيص للذهب": تاريخها يقول إنها أخطر.
- الاحتفاظ بكل شيء ورقي: الفواتير والوزن والعيار تحمي عند البيع.

## قبل أن تقرر
اسأل نفسك ثلاثة أسئلة:
1. متى أحتاج هذا المال؟ (سنة أم عشر)
2. هل أتحمل سعراً ينخفض 30% ولا أبيع؟
3. هل أحتاج إيراداً دورياً أم حفظ قيمة فقط؟

إن كانت الإجابات: "قريب، لا، إيراد" فالدولار (والودائع) أنسب.
وإن كانت: "بعيد، نعم، حفظ" فالذهب مناسب لنصيبك.
والفضة لمن يريد زيادة التنويع ولا يخاف التقلب.

## الخلاصة العملية
- احتفظ بمصروفك وطوارئك بالدولار/العملة المحلية.
- ابدأ تنويعك بالذهب بخطة ثابتة.
- أضف الفضة إن كانت ميزانيتك تسمح بتقلب أعلى.
- تابع الأسعار يومين قبل الشراء، ولا تتخذ قراراً كبيراً في يوم.
[متابعة الأسعار](https://coin.to.com.ly/) تجمع الذهب والفضة والعملات في مكان واحد.`,
  },
  {
    slug: "household-budget-plan",
    project: "i",
    title: "مصروف البيت: كيف توزع راتبك على الشهر؟",
    desc: "خطة ميزانية شهرية عملية: قاعدة 50/30/20، صندوق الطوارئ، الديون، والفواتير الموسمية.",
    date: "2026-12-22",
    minutes: 5,
    image: "/articles/household-budget.jpg",
    body: `الراتب يأتي مرة واحدة شهرياً، والمصروفات تأتي كل يوم. هذه هي المشكلة كلها، وهذا الحل بسيط لكنه يحتاج انتظاماً.

## ابدأ بأرقام لا مشاعر
قبل أي نصيحة، اكتب بالأرقام:
- صافي الدخل الشهري.
- المصروفات الثابتة (إيجار، فواتير، إنترنت، تعليم).
- المصروفات المتغيرة (طعام، مواصلات، دواء).
- الأقساط والديون.
- ما تبقى فعلياً في آخر الشهر.
هذه الخمسة هي صورة شهرك. لا تتخذ قراراً قبل أن تراها.

## قاعدة 50/30/20
توزيع بسيط يصلح كنقطة بداية:
- 50% للضروريات: سكن، طعام، مواصلات، فواتير.
- 30% للرغبات: مطاعم، خروج، ألعاب، هدايا.
- 20% للمستقبل: ادخار، استثمار، سداد ديون.
في بلد ترتفع فيه أسعار الغذاء والإيجار، قد تتجاوز الضروريات 50%. لا بأس: خذ نسبة الادخار من الباقي ولو 5%، ثم حسّنها تدريجياً.

## المظروف الشهري (طرق حديثة لفكرة قديمة)
قسم راتبك عند استلامه، لا في آخر الشهر:
- حساب المصروف اليومي: مبلغ ثابت أسبوعي.
- حساب الفواتير: ما يكفي الفواتير المستحقة هذا الشهر.
- حساب الادخار: يخرج أولاً، قبل أي شيء.
الفكرة: عندما ينفد مبلغ الأسبوع تتوقف، لا تعتمد على "إرادتك" في كل قرار.

## صندوق الطوارئ أولاً
قبل أي استثمار: ادّخر 3 أشهر من مصاريفك الضرورية.
- مريض؟ تعطل؟ إصلاح مفاجئ؟ الصندوق يحميك من الدين.
- احفظه في مكان يمكن الوصول إليه خلال يومين، لا في أصل يتقلب سعره.
ابدأ بمبلغ صغير (شهر واحد) ثم كبّره.

## الديون: رتّبها
اكتب كل دين: المبلغ، الفائدة، القسط.
استخدم إحدى الطريقتين:
- كرة الثلج: اسدد الأصغر أولاً للحافز النفسي.
- الانهيار: اسدد الأعلى فائدة أولاً لتوفر أموالاً.
لا تستثمر وعليك دين بفائدة مرتفعة: سداد الدين عائد مضمون.

## الفواتير الموسمية
الميزانية تفشل غالباً في رمضان والأعياد والعودة للمدارس.
- احسب مصروف المناسبات السنوي وقسمه على 12.
- ضع مبلغاً شهرياً صغيراً في "مظروف المناسبات".
عند مجيء المناسبة لن تشعر بضربة واحدة.

## أسبوعياً لا شهرياً فقط
10 دقائق كل جمعة:
- كم صرفت هذا الأسبوع؟
- ماذا ستدفع الأسبوع القادم؟
- هل تعديل واحد مطلوب؟
المراجعة القصيرة المتكررة أفضل من جلسة طويلة لا تحصل.

## خطأ شائع: الميزانية المثالية الورقية
الجدول المفصل جميل، لكنك لن تملأه بعد شهر.
استخدم ثلاثة تصنيفات فقط في البداية: ضرورة، رغبة، مستقبل.
التبسيط هو ما يدوم.

## أدوات
تطبيق بسيط في المتصفح يكفي، بشرط:
- بياناتك محفوظة ويمكنك نسخها احتياطياً.
- لا يحتاج حساباً لمجرد تسجيل مصروف.
- يظهر لك إجمالي الشهر في نظرة واحدة.
[متتبع المصروفات](https://i.to.com.ly/) يعمل في المتصفح ويحفظ بياناتك محلياً على جهازك.

## أول أسبوع عملي
1. اكتب خمسة أرقامك أعلاه.
2. افتح حساب ادخاراً ولو منفصلاً ذهنياً.
3. قرر مبلغ الأسبوع للمصروف اليومي.
4. ذكّر نفسك: الهدف ليس الكمال، بل أن تعرف إلى أين يذهب مالك.`,
  },
  {
    slug: "food-additives-explained",
    project: "f",
    lang: "en",
    title: "Food Additives Explained: What E-Numbers Actually Mean",
    desc: "E-numbers are not warnings. They are a dictionary. Learn the groups, the common ones, and how to read a label in seconds.",
    date: "2026-12-22",
    minutes: 5,
    image: "/articles/food-additives.jpg",
    body: `Food additives are everywhere: in bread, soda, yogurt, candy, and even in some products marketed as natural. The labels can look like chemistry homework.

But behind the codes there is a simple idea. Additives are substances added on purpose to make food last longer, look better, taste better, or mix properly.

Once you understand the system, reading a label takes seconds instead of minutes.

## What an E-number is
The E-number system exists so that the same additive has the same code in every country.

- E100-E199: colors
- E200-E299: preservatives
- E300-E399: antioxidants and acidity regulators
- E400-E499: thickeners, stabilizers, emulsifiers
- E500-E599: acidity regulators, anti-caking agents
- E600-E699: flavor enhancers
- E900-E999: glazing agents, sweeteners, and others

A product listing E330 is listing citric acid. Same substance, two names.

## Why manufacturers use them
Three practical reasons:

1. Shelf life. Without preservatives, many products would spoil in days.
2. Consistency. Emulsifiers keep sauces from separating in the bottle.
3. Cost and taste. Sweeteners and enhancers can deliver flavor more cheaply.

None of this is automatically bad. But not all additives serve you equally.

## The groups worth knowing
- Colors (E100-E199) are mostly cosmetic. Some people avoid specific ones (E120 is carmine, derived from insects) for religious or dietary reasons.
- Preservatives (E200-E299) protect against bacteria and mold. Sodium benzoate (E211) is common in soft drinks.
- Emulsifiers (E400-E499) keep texture stable. Lecithin (E322) is in almost everything.
- Sweeteners: aspartame (E951), stevia (E960), and others appear in sugar-free products.
- Flavor enhancers (E621) means monosodium glutamate, famous for both popularity and controversy.

## Are additives safe?
Every approved additive has passed safety review, and regulators usually set a maximum acceptable daily intake. For most people, ordinary consumption stays far below those limits.

The honest complications:

- Some people are sensitive to specific additives. Sulfites and certain colors are classic examples.
- Safe describes individual substances, not endless combinations.
- Ultra-processed food tends to contain many additives at once. Research links heavy consumption of such food with poorer health outcomes, though the details remain debated.

So the practical advice is not to avoid all E-numbers. It is to eat more whole food and to know what is in your treats.

## Common myths
- "E-numbers are all chemicals." Water is a chemical. Vanilla extract contains dozens of compounds.
- "If it has E-numbers, it is processed junk." Orange juice may list E300, which is vitamin C.
- "Natural means safe." Some plants are toxic, and some natural colors are allergens.

## How to read a label in 10 seconds
1. A short ingredient list usually means fewer additives.
2. Ingredients are ordered by amount, so the first three matter most.
3. Ignore marketing words like premium or natural, and read the list itself.
4. When comparing two brands, check which has fewer additives you personally care about.

## A shopping routine that works
- Shop mostly from the fresh sections: produce, meat, dairy.
- Buy treats you actually like. Do not spend your additive allowance on things you do not enjoy.
- Compare two brands of the same product and prefer the shorter list when the price is equal.
- Reduce frequency instead of banning categories. Banning creates cravings, reducing creates habits.

## Allergies and personal preferences
If you avoid animal-derived ingredients, check E120 (carmine), E904 (shellac), and gelatin (which is not an E-number).

If you have a diagnosed allergy, your doctor's list beats any general article. Take it to the store.

## Bottom line
Additives are tools, not villains. The E-number system is a dictionary, not a warning label. Learn a dozen codes you care about, keep treats occasional, and let a barcode scanner do the tedious work while shopping.
[Food Checker](/?app=f) reads a product barcode and shows its ingredients and known additives.`,
  },
  {
    slug: "obd-codes-beginner-guide",
    project: "p",
    lang: "en",
    title: "Reading OBD-II Codes: A Beginner's Guide Before the Mechanic",
    desc: "What the check-engine light means, how to read a code, the most common ones, and when to stop and see a professional.",
    date: "2026-12-22",
    minutes: 5,
    image: "/articles/obd-codes.jpg",
    body: `The check-engine light comes on. Most drivers do one of two things: ignore it for months, or drive straight to a mechanic and accept whatever bill appears.

There is a third option: read the code yourself, understand roughly what it means, and make a better decision.

## What OBD-II is
Since the mid-1990s, cars sold in most markets include an on-board diagnostics port (OBD-II), usually under the dashboard near the steering wheel. A small scanner plugged into it reads the computer's stored trouble codes.

A basic Bluetooth scanner costs less than a single unnecessary workshop visit in many cases. Phone apps display the codes.

## The code format
A code like P0420 is structured:

- First letter: the system. P is powertrain, B is body, C is chassis, U is network.
- First digit: whether it is a manufacturer-specific or generic code.
- Remaining digits: the exact fault.

This is why P0420 on one car resembles P0420 on another: generic codes are standardized.

## Common codes and what they usually mean
- P0300: random misfire. Often spark plugs, coils, or injectors. Do not ignore it: unfinished fuel burns the catalytic converter.
- P0420: catalytic converter efficiency below threshold. Frequently the converter, but often an oxygen sensor or an exhaust leak first.
- P0171: fuel system too lean. Usually a vacuum leak or a dirty mass airflow sensor.
- P0128: coolant temperature below thermostat regulating temperature. Usually the thermostat.
- P0455: large evaporative emission leak. Often a loose fuel cap.
- U0100: lost communication with engine control module. Electrical, not mechanical.

A code is a direction, not a verdict.

## What to do when the light comes on
1. Check the light behavior: steady means usually safe to drive to a shop. Flashing means stop soon: active misfire can damage the converter.
2. Note symptoms: shaking, power loss, smell, overheating. These matter more than the code itself.
3. Read the code, and write it down before anyone clears it.
4. Search the code with your car model and engine. The same code has different usual causes on different cars.

## Do not clear codes blindly
Clearing a code erases the evidence. Mechanics then see a car with no history. It also resets emission readiness, so an inspection may fail for days afterward.

Clear codes only after the fix, so you can confirm the light stays off.

## Freeze frame data
Most scanners show the conditions at the moment the fault was stored: speed, RPM, temperature. This snapshot often points to the cause better than the code alone. For example, a misfire appearing only at high RPM suggests ignition under load.

## When to stop
Go to a professional if:
- The light flashes.
- There is smoke, overheating, or a strong fuel smell.
- The code involves brakes, airbags, or steering.
- You read the same code twice after a repair.

## Why this saves money
Not because you will fix everything yourself. Because:
- You arrive knowing what to ask.
- You can decline unrelated add-ons.
- You recognize when a quote does not match the problem.

Knowledge does not replace the mechanic. It changes the conversation.
[Car Diagnostics](https://p.to.com.ly/) explains codes simply in Arabic.`,
  },
  {
    slug: "pwa-explained",
    project: "n",
    lang: "en",
    title: "Progressive Web Apps Explained: Why They Matter",
    desc: "What makes a website installable, how service workers enable offline use, and where PWAs still fall short.",
    date: "2026-12-22",
    minutes: 5,
    image: "/articles/pwa-explained.jpg",
    body: `For years, building an app meant choosing: a website, or a native app in a store.

A Progressive Web App (PWA) is the third option: a website that can be installed like an app, work offline, and update instantly.

## The three pillars
A PWA is not a special technology. It is a website plus capabilities:

1. HTTPS. Required for everything below.
2. A web app manifest. A JSON file describing the name, icons, colors, and how the app should display.
3. A service worker. A script that runs in the background and can cache resources and handle network requests.

## The manifest
The manifest tells the device how to present your site when installed:

- name and short_name
- icons at multiple sizes (at least 192 and 512 pixels)
- start_url: where the app opens
- display: standalone removes the browser address bar
- theme_color and background_color for the splash screen

Without a manifest, the browser shows your site as a bookmark, not an app.

## The service worker
This is the engine. It sits between your page and the network:

- It caches the app shell, so the interface opens instantly.
- It can serve cached content when offline.
- It can implement strategies per resource: network-first for fresh data, cache-first for static assets.

A common mistake is caching everything aggressively. Users then see stale content forever. Good PWAs choose the strategy per file type.

## What the user gets
- Install from the browser, no store.
- An icon on the home screen.
- Faster loading after the first visit.
- Offline or unreliable-network tolerance.
- Instant updates: everyone gets the new version on the next load.

## What the owner gets
- One codebase instead of web, iOS, and Android versions.
- No store review delays or fees.
- Direct relationship with users, no gatekeeper.
- Lower cost for small teams.

## Where PWAs fall short
Be honest about the limits:

- iOS support has historically lagged. Some features still arrive later on Safari than Chrome.
- Deep hardware access (background Bluetooth, heavy processing) remains limited.
- Store discovery is lost: you must market the app yourself.
- Push notifications on iOS exist but with restrictions.

If your app needs background sensors or heavy graphics, native may still win.

## When a PWA is the right choice
It usually is when:
- The app is content, tools, forms, commerce, or dashboards.
- You target broad devices with a small team.
- Offline reading matters more than background processing.

## A practical checklist
- Manifest with correct icons and start_url.
- Service worker with a deliberate caching strategy.
- Responsive design, since installation happens on phones too.
- HTTPS everywhere.
- Test the install prompt on Android and the Add to Home Screen flow on iOS.

## The bigger idea
The web was designed to be universal. PWAs bring app-like comfort without breaking that promise. For many projects, they are the most sensible choice before considering a store presence.
[PWA Maker](https://n.to.com.ly/) helps you prepare your site as an installable app.`,
  },
];
