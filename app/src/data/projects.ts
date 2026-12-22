export type ProjectStatus = "live" | "legacy" | "soon";
export type Category = "islamic" | "ai" | "tools" | "maps" | "design" | "dev" | "games" | "business" | "archive";

export interface Project {
  slug: string;
  letter: string;
  oldDomain: string;
  name: string;
  nameAr: string;
  desc: string;
  category: Category;
  kind: "app" | "legacy" | "external";
  status: ProjectStatus;
  href?: string;
  note?: string;
}

export const CATEGORIES: { id: Category; name: string; hint: string; nameEn: string; hintEn: string }[] = [
  { id: "islamic", name: "إسلامي", hint: "قرآن، حديث، فتاوى", nameEn: "Islamic", hintEn: "Quran, hadith, fatwas" },
  { id: "ai", name: "ذكاء اصطناعي", hint: "وكلاء وأدوات ذكية", nameEn: "AI", hintEn: "Agents and smart tools" },
  { id: "tools", name: "أدوات", hint: "خدمات يومية سريعة", nameEn: "Tools", hintEn: "Quick everyday services" },
  { id: "maps", name: "خرائط وملاحة", hint: "جغرافيا وطقس وطيران", nameEn: "Maps", hintEn: "Geography, weather, aviation" },
  { id: "design", name: "تصميم وهوية", hint: "شعارات وقوالب", nameEn: "Design", hintEn: "Logos and templates" },
  { id: "dev", name: "تطوير", hint: "برمجة وبناء مواقع", nameEn: "Development", hintEn: "Code and site building" },
  { id: "games", name: "تجارب وألعاب", hint: "مختبرات وتجارب", nameEn: "Games", hintEn: "Labs and experiments" },
  { id: "business", name: "أعمال ونطاقات", hint: "خدمات وأصول رقمية", nameEn: "Business", hintEn: "Services and digital assets" },
  { id: "archive", name: "أرشيف", hint: "مشاريع محفوظة", nameEn: "Archive", hintEn: "Preserved projects" },
];

export const PROJECTS: Project[] = [
  { slug: "a", letter: "A", oldDomain: "a.plc.ly", name: "A Tools", nameAr: "أدوات A", desc: "مجموعة أدوات ويب سريعة في مكان واحد.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: a.plc.ly" },
  { slug: "ai", letter: "A", oldDomain: "ai.org.ly", name: "AI Index", nameAr: "فهرس المعرفة", desc: "فهرس معرفي ذكي يجمّع موضوعات مفيدة.", category: "ai", kind: "legacy", status: "soon" },
  { slug: "at", letter: "A", oldDomain: "at.com.ly", name: "NeuroStrike", nameAr: "نيورو سترايك", desc: "لعبة تدريب ملاكمة تفاعلية.", category: "games", kind: "legacy", status: "soon" },
  { slug: "agent", letter: "A", oldDomain: "agent.to.com.ly", name: "TO Agent", nameAr: "وكيل TO", desc: "وكيل ذكي لتحليل البيانات وتنفيذ المهام.", category: "ai", kind: "external", status: "live", href: "https://agent.to.com.ly" },

  { slug: "b", letter: "B", oldDomain: "b.com.ly", name: "B Design", nameAr: "تصميم B", desc: "تصميم منشورات وصور سوشيال بسرعة.", category: "design", kind: "legacy", status: "soon" },
  { slug: "browser", letter: "B", oldDomain: "browser.com.ly", name: "Browser", nameAr: "متصفح AI", desc: "مساحة تصفح وبحث بمساعدة الذكاء الاصطناعي.", category: "ai", kind: "legacy", status: "soon" },
  { slug: "bukhari", letter: "B", oldDomain: "bukhari.to.com.ly", name: "Bukhari", nameAr: "صحيح البخاري", desc: "تصفح الأحاديث النبوية من صحيح البخاري.", category: "islamic", kind: "external", status: "live", href: "https://bukhari.to.com.ly" },
  { slug: "brand", letter: "B", oldDomain: "brand.to.com.ly", name: "Brand Tester", nameAr: "اختبار الهوية", desc: "تجربة ومعاينة الهوية البصرية.", category: "design", kind: "external", status: "live", href: "https://brand.to.com.ly" },

  { slug: "code", letter: "C", oldDomain: "code.com.ly", name: "Code", nameAr: "أدوات الكود", desc: "أدوات نص وكود للمطورين.", category: "dev", kind: "legacy", status: "soon" },
  { slug: "coin", letter: "C", oldDomain: "coin.com.ly", name: "Coin", nameAr: "الذهب والعملات", desc: "متابعة أسعار الذهب والفضة والعملات.", category: "business", kind: "legacy", status: "live", note: "كان سابقاً: coin.com.ly" },
  { slug: "compass", letter: "C", oldDomain: "compass.org.ly", name: "Compass", nameAr: "بوصلة القبلة", desc: "تحديد اتجاه القبلة بدقة حسب موقعك.", category: "islamic", kind: "legacy", status: "soon" },
  { slug: "com", letter: "C", oldDomain: "com.net.ly", name: "Solutions Code", nameAr: "مساحة حلول", desc: "مساحة عمل ذكية لتوليد وبناء الأكواد.", category: "dev", kind: "legacy", status: "soon" },
  { slug: "ck", letter: "C", oldDomain: "ck.to.com.ly", name: "CKeyboard", nameAr: "لوحة CKeyboard", desc: "لوحة مفاتيح ذكية تدعم الإدخال الصوتي.", category: "tools", kind: "external", status: "live", href: "https://ck.to.com.ly" },

  { slug: "dict", letter: "D", oldDomain: "dict.ly", name: "Dict", nameAr: "القاموس الذكي", desc: "قاموس وترجمة سريعة بكلمات وأمثلة.", category: "tools", kind: "legacy", status: "soon" },
  { slug: "do", letter: "D", oldDomain: "do.com.ly", name: "Do", nameAr: "المفكرة", desc: "مفكرة نصوص عربية خفيفة تعمل بالمتصفح.", category: "tools", kind: "legacy", status: "soon" },

  { slug: "easy", letter: "E", oldDomain: "easy.com.ly", name: "Easy", nameAr: "استوديو الخط", desc: "تصميم مخطوطات وأغلفة بخطوط عربية.", category: "design", kind: "legacy", status: "soon" },
  { slug: "explorer", letter: "E", oldDomain: "explorer.to.com.ly", name: "Blogger Explorer", nameAr: "مستكشف المدونات", desc: "بحث واستكشاف مدونات بلوجر.", category: "tools", kind: "external", status: "live", href: "https://explorer.to.com.ly" },

  { slug: "f", letter: "F", oldDomain: "f.com.ly", name: "F-Checker", nameAr: "فاحص الغذاء", desc: "افحص الباركود أو رقم E لمعرفة المضافات والتنبيهات.", category: "tools", kind: "app", status: "live", note: "كان سابقاً: f.com.ly" },
  { slug: "fatwa", letter: "F", oldDomain: "fatwa.to.com.ly", name: "Fatwa", nameAr: "موسوعة الفتاوى", desc: "أرشيف وبحث في الفتاوى.", category: "islamic", kind: "external", status: "live", href: "https://fatwa.to.com.ly" },

  { slug: "g", letter: "G", oldDomain: "g.com.ly", name: "GeoPoint", nameAr: "جيو بوينت", desc: "أدوات وخدمات جغرافية ونقاط مكانية.", category: "maps", kind: "legacy", status: "live", note: "كان سابقاً: g.com.ly" },
  { slug: "gaza", letter: "G", oldDomain: "gaza.ly", name: "Gaza", nameAr: "ذاكرة غزة", desc: "صفحة توثيق وذاكرة رقمية.", category: "archive", kind: "legacy", status: "soon" },
  { slug: "glob", letter: "G", oldDomain: "glob.ly", name: "Glob", nameAr: "Glob هندسة", desc: "خدمات هندسة معمارية وتصميم.", category: "business", kind: "legacy", status: "soon" },

  { slug: "h", letter: "H", oldDomain: "h.com.ly", name: "H", nameAr: "الكتابة الصوتية", desc: "حوّل الكلام إلى نص عربي بسهولة.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: h.com.ly" },
  { slug: "hold", letter: "H", oldDomain: "hold.ly", name: "Hold", nameAr: "حجز النطاقات", desc: "عرض وإدارة أسماء نطاقات.", category: "business", kind: "legacy", status: "soon" },
  { slug: "huge", letter: "H", oldDomain: "huge.ly", name: "Huge", nameAr: "Huge", desc: "اسم نطاق محفوظ ضمن المحفظة.", category: "business", kind: "legacy", status: "soon" },

  { slug: "i", letter: "I", oldDomain: "i.com.ly", name: "i", nameAr: "متتبع المصروفات", desc: "تتبع بسيط للمصاريف اليومية.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: i.com.ly" },
  { slug: "inbox", letter: "I", oldDomain: "inbox.com.ly", name: "Inbox", nameAr: "Inbox استشارات", desc: "استشارات وأصول رقمية وبرمجيات.", category: "business", kind: "legacy", status: "live", note: "كان سابقاً: inbox.com.ly" },

  { slug: "j", letter: "J", oldDomain: "j.com.ly", name: "J", nameAr: "صانع الأيقونات", desc: "توليد أيقونات وفافكون للمواقع.", category: "design", kind: "legacy", status: "soon" },

  { slug: "k", letter: "K", oldDomain: "k.com.ly", name: "K", nameAr: "موسوعة K", desc: "موسوعة معلومات معرفية خفيفة.", category: "tools", kind: "legacy", status: "soon" },

  { slug: "l", letter: "L", oldDomain: "l.com.ly", name: "L", nameAr: "بوابة L", desc: "خدمات رقمية وتصميم مواقع.", category: "business", kind: "legacy", status: "soon" },
  { slug: "labs", letter: "L", oldDomain: "labs.ly", name: "Labs", nameAr: "المختبر", desc: "تجارب ومشاريع صغيرة.", category: "games", kind: "legacy", status: "soon" },
  { slug: "logo", letter: "L", oldDomain: "logo.to.com.ly", name: "Logo Factory", nameAr: "مصنع الشعارات", desc: "إنشاء شعارات سريعة بجودة عالية.", category: "design", kind: "external", status: "live", href: "https://logo.to.com.ly" },

  { slug: "mean", letter: "M", oldDomain: "mean.com.ly", name: "Mean", nameAr: "الحاسبة", desc: "آلة حاسبة تفاعلية بسيطة.", category: "tools", kind: "legacy", status: "soon" },

  { slug: "n", letter: "N", oldDomain: "n.com.ly", name: "N", nameAr: "صانع PWA", desc: "حوّل موقعك إلى تطبيق ويب PWA.", category: "dev", kind: "legacy", status: "live", note: "كان سابقاً: n.com.ly" },

  { slug: "order", letter: "O", oldDomain: "order.com.ly", name: "Order", nameAr: "طلبات العقار", desc: "بوابة طلبات وإعلانات عقارية.", category: "business", kind: "legacy", status: "soon" },

  { slug: "p", letter: "P", oldDomain: "p.com.ly", name: "P", nameAr: "تشخيص السيارات", desc: "شرح أكواد أعطال السيارات بشكل مبسط.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: p.com.ly" },

  { slug: "r", letter: "R", oldDomain: "r.com.ly", name: "R Drone", nameAr: "حرب الدرونز", desc: "لعبة قتال طائرات بدون طيار.", category: "games", kind: "legacy", status: "live", note: "كان سابقاً: r.com.ly" },
  { slug: "rain", letter: "R", oldDomain: "rain.ly", name: "Rain", nameAr: "رادار المطر", desc: "متابعة الأمطار والطقس.", category: "maps", kind: "legacy", status: "soon" },
  { slug: "race", letter: "R", oldDomain: "race.to.com.ly", name: "Naboo Hydro-GP", nameAr: "سباق Naboo", desc: "تجربة سباق فضائي.", category: "games", kind: "external", status: "live", href: "https://race.to.com.ly" },

  { slug: "s", letter: "S", oldDomain: "s.com.ly", name: "S-Scan", nameAr: "ماسح S", desc: "مسح QR واستخراج نص من الصور.", category: "tools", kind: "legacy", status: "soon" },
  { slug: "sky", letter: "S", oldDomain: "sky.to.com.ly", name: "Open Sky", nameAr: "رادار الطيران", desc: "تتبع حركة الطيران على الخريطة.", category: "maps", kind: "external", status: "live", href: "https://sky.to.com.ly" },

  { slug: "t", letter: "T", oldDomain: "t.com.ly", name: "T", nameAr: "محرك T", desc: "عرض ومعالجة ومشاركة ملفات PDF والصور بأمان.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: t.com.ly" },
  { slug: "tank", letter: "T", oldDomain: "tank.plc.ly", name: "Tank", nameAr: "خزانات", desc: "شركة تصنيع خزانات حديدية.", category: "business", kind: "legacy", status: "soon" },
  { slug: "tools", letter: "T", oldDomain: "tools.to.com.ly", name: "Web Tools", nameAr: "أدوات الويب", desc: "أدوات ويب للمطورين والإنتاجية.", category: "tools", kind: "external", status: "live", href: "https://tools.to.com.ly" },
  { slug: "templates", letter: "T", oldDomain: "templates.to.com.ly", name: "Blogger Themes", nameAr: "قوالب بلوجر", desc: "قوالب بلوجر جاهزة.", category: "design", kind: "external", status: "live", href: "https://templates.to.com.ly" },

  { slug: "u", letter: "U", oldDomain: "u.com.ly", name: "U Engine", nameAr: "مولّد 3D", desc: "مولّد مجسمات 3D للاستخدام التجاري.", category: "design", kind: "legacy", status: "soon" },
  { slug: "unit", letter: "U", oldDomain: "unit.ly", name: "Unit", nameAr: "Unit", desc: "اسم نطاق محفوظ ضمن المحفظة.", category: "business", kind: "legacy", status: "soon" },

  { slug: "v", letter: "V", oldDomain: "v.com.ly", name: "V Vault", nameAr: "الموثق الآمن", desc: "حفظ رموز ومعلومات بشكل محلي.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: v.com.ly" },
  { slug: "vs", letter: "V", oldDomain: "vs.com.ly", name: "VS", nameAr: "عارض PDF متقدم", desc: "عارض PDF بميزات إضافية.", category: "tools", kind: "legacy", status: "soon" },

  { slug: "way", letter: "W", oldDomain: "way.com.ly", name: "Way", nameAr: "مولّد مباني", desc: "توليد تصاميم مباني بارامترية.", category: "design", kind: "legacy", status: "soon" },
  { slug: "well", letter: "W", oldDomain: "well.ly", name: "Well", nameAr: "Well", desc: "اسم نطاق محفوظ ضمن المحفظة.", category: "business", kind: "legacy", status: "soon" },
  { slug: "whisper", letter: "W", oldDomain: "whisper.com.ly", name: "Whisper", nameAr: "همس", desc: "مساعدة على الطلاقة والكلام.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: whisper.com.ly" },
  { slug: "word", letter: "W", oldDomain: "word.com.ly", name: "Word", nameAr: "كلمة", desc: "قاموس ومعاني كلمات سريع.", category: "tools", kind: "legacy", status: "live", note: "كان سابقاً: word.com.ly" },
];

export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
export const AR_LETTERS = ["أ","ب","ت","ث","ج","ح","خ","د","ذ","ر","ز","س","ش","ص","ض","ط","ظ","ع","غ","ف","ق","ك","ل","م","ن","هـ","و","ي"];

// English one-line descriptions (used when the hub language is English).
export const DESC_EN: Record<string, string> = {
  a: "A fast collection of everyday web tools in one place.",
  ai: "A smart knowledge index that gathers useful topics.",
  at: "NeuroStrike — an interactive boxing training game.",
  agent: "AI agent for data analysis and task execution.",
  b: "Create social posts and images quickly.",
  browser: "AI-assisted browsing and search workspace.",
  bukhari: "Browse hadith from Sahih al-Bukhari.",
  brand: "Visual identity testing and preview.",
  ck: "A smart keyboard with voice input support.",
  code: "Text and code utilities for developers.",
  coin: "Track gold, silver and currency prices.",
  compass: "Accurate qibla direction from your location.",
  com: "A smart workspace for generating and building code.",
  dict: "Fast dictionary and translation with examples.",
  do: "A lightweight Arabic notes app in your browser.",
  easy: "Arabic calligraphy and cover design studio.",
  explorer: "Search and explore Blogger blogs.",
  f: "Scan a barcode or E-number to see additives and alerts.",
  fatwa: "Searchable archive of fatwas.",
  g: "Geographic tools and place points.",
  gaza: "A digital memory and documentation page.",
  glob: "Architecture and design services.",
  h: "Convert Arabic speech to text easily.",
  hold: "Domain names browsing and management.",
  huge: "A domain name kept in the portfolio.",
  i: "Simple daily expense tracking.",
  inbox: "Consulting, digital assets and software.",
  j: "Generate icons and favicons for websites.",
  k: "A light knowledge encyclopedia.",
  l: "Digital services and web design.",
  labs: "Experiments and small projects.",
  logo: "Create quick high-quality logos.",
  mean: "A simple interactive calculator.",
  n: "Turn your website into a PWA.",
  order: "Real-estate listings and order portal.",
  p: "Car trouble codes explained in a simple way.",
  r: "A drone combat game.",
  rain: "Rain and weather tracking.",
  race: "Naboo Hydro-GP space racing experience.",
  s: "QR scanning and text extraction from images.",
  sky: "Flight tracking radar on a map.",
  t: "View, process and share PDFs and images securely.",
  tank: "A steel tank manufacturing company.",
  templates: "Ready-made Blogger themes.",
  tools: "Web tools for developers and productivity.",
  u: "3D model generator for commercial use.",
  unit: "A domain name kept in the portfolio.",
  v: "Keep passwords and secrets locally.",
  vs: "An advanced PDF viewer.",
  way: "Parametric building design generator.",
  well: "A domain name kept in the portfolio.",
  whisper: "Speaking fluency practice.",
  word: "Fast dictionary and word meanings.",
};

export function projectsByLetter(letter: string) { return PROJECTS.filter((p) => p.letter === letter); }
export function projectsByCategory(cat: Category) { return PROJECTS.filter((p) => p.category === cat); }

export function projectHref(p: Project) {
  if (p.kind === "external" && p.href) return p.href;
  if (p.status === "live" && p.kind === "app") return `?app=${p.slug}`;
  if (p.status === "live" && p.kind === "legacy") return `/legacy/${p.slug}/`;
  return `?preview=${p.slug}`;
}

export function searchProjects(q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return PROJECTS.filter((p) => {
    const cat = CATEGORIES.find((c) => c.id === p.category);
    return [p.slug, p.letter, p.oldDomain, p.name, p.nameAr, p.desc, DESC_EN[p.slug] ?? "", cat?.name ?? "", cat?.nameEn ?? "", p.note ?? "", p.category]
      .join(" ")
      .toLowerCase()
      .includes(s);
  });
}
