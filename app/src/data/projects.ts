export type ProjectStatus = "live" | "legacy" | "soon";

export interface Project {
  slug: string;
  letter: string;
  /** Original domain or existing subdomain label */
  oldDomain: string;
  name: string;
  nameAr: string;
  kind: "app" | "legacy" | "external";
  status: ProjectStatus;
  href?: string;
  note?: string;
}

export const PROJECTS: Project[] = [
  { slug: "a", letter: "A", oldDomain: "a.plc.ly", name: "A Tools", nameAr: "أدوات", kind: "legacy", status: "soon" },
  { slug: "ai", letter: "A", oldDomain: "ai.org.ly", name: "AI Index", nameAr: "فهرس المعرفة", kind: "legacy", status: "soon" },
  { slug: "at", letter: "A", oldDomain: "at.com.ly", name: "NeuroStrike", nameAr: "نيورو سترايك", kind: "legacy", status: "soon" },
  { slug: "agent", letter: "A", oldDomain: "agent.to.com.ly", name: "TO Agent", nameAr: "الوكيل الذكي وتحليل البيانات", kind: "external", status: "live", href: "https://agent.to.com.ly" },

  { slug: "b", letter: "B", oldDomain: "b.com.ly", name: "B Design", nameAr: "تصميم", kind: "legacy", status: "soon" },
  { slug: "browser", letter: "B", oldDomain: "browser.com.ly", name: "Browser", nameAr: "متصفح AI", kind: "legacy", status: "soon" },
  { slug: "bukhari", letter: "B", oldDomain: "bukhari.to.com.ly", name: "Bukhari", nameAr: "صحيح البخاري", kind: "external", status: "live", href: "https://bukhari.to.com.ly" },
  { slug: "brand", letter: "B", oldDomain: "brand.to.com.ly", name: "Brand Tester", nameAr: "اختبار الهوية البصرية", kind: "external", status: "live", href: "https://brand.to.com.ly" },

  { slug: "code", letter: "C", oldDomain: "code.com.ly", name: "Code", nameAr: "أدوات المطور", kind: "legacy", status: "soon" },
  { slug: "coin", letter: "C", oldDomain: "coin.com.ly", name: "Coin", nameAr: "الذهب والعملات", kind: "legacy", status: "soon" },
  { slug: "compass", letter: "C", oldDomain: "compass.org.ly", name: "Compass", nameAr: "بوصلة القبلة", kind: "legacy", status: "soon" },
  { slug: "com", letter: "C", oldDomain: "com.net.ly", name: "Solutions Code", nameAr: "مساحة AI", kind: "legacy", status: "soon" },
  { slug: "ck", letter: "C", oldDomain: "ck.to.com.ly", name: "CKeyboard", nameAr: "لوحة مفاتيح ذكية", kind: "external", status: "live", href: "https://ck.to.com.ly" },

  { slug: "dict", letter: "D", oldDomain: "dict.ly", name: "Dict", nameAr: "القاموس الذكي", kind: "legacy", status: "soon" },
  { slug: "do", letter: "D", oldDomain: "do.com.ly", name: "Do", nameAr: "المفكرة", kind: "legacy", status: "soon" },

  { slug: "easy", letter: "E", oldDomain: "easy.com.ly", name: "Easy", nameAr: "استوديو الخط", kind: "legacy", status: "soon" },
  { slug: "explorer", letter: "E", oldDomain: "explorer.to.com.ly", name: "Blogger Explorer", nameAr: "محرك بحث المدونات", kind: "external", status: "live", href: "https://explorer.to.com.ly" },

  { slug: "f", letter: "F", oldDomain: "f.com.ly", name: "F-Checker", nameAr: "فحص الغذاء", kind: "app", status: "live", note: "كان سابقاً: f.com.ly" },
  { slug: "fatwa", letter: "F", oldDomain: "fatwa.to.com.ly", name: "Fatwa", nameAr: "موسوعة الفتاوى", kind: "external", status: "live", href: "https://fatwa.to.com.ly" },

  { slug: "g", letter: "G", oldDomain: "g.com.ly", name: "GeoPoint", nameAr: "جغرافيا", kind: "legacy", status: "soon" },
  { slug: "gaza", letter: "G", oldDomain: "gaza.ly", name: "Gaza", nameAr: "ذاكرة غزة", kind: "legacy", status: "soon" },
  { slug: "glob", letter: "G", oldDomain: "glob.ly", name: "Glob", nameAr: "هندسة معمارية", kind: "legacy", status: "soon" },

  { slug: "h", letter: "H", oldDomain: "h.com.ly", name: "H", nameAr: "الكتابة الصوتية", kind: "legacy", status: "soon" },
  { slug: "hold", letter: "H", oldDomain: "hold.ly", name: "Hold", nameAr: "سوق النطاقات", kind: "legacy", status: "soon" },
  { slug: "huge", letter: "H", oldDomain: "huge.ly", name: "Huge", nameAr: "نطاق", kind: "legacy", status: "soon" },

  { slug: "i", letter: "I", oldDomain: "i.com.ly", name: "i", nameAr: "متتبع المصروفات", kind: "legacy", status: "soon" },
  { slug: "inbox", letter: "I", oldDomain: "inbox.com.ly", name: "Inbox", nameAr: "استشارات رقمية", kind: "legacy", status: "soon" },

  { slug: "j", letter: "J", oldDomain: "j.com.ly", name: "J", nameAr: "صانع الأيقونات", kind: "legacy", status: "soon" },

  { slug: "k", letter: "K", oldDomain: "k.com.ly", name: "K", nameAr: "موسوعة", kind: "legacy", status: "soon" },

  { slug: "l", letter: "L", oldDomain: "l.com.ly", name: "L", nameAr: "بوابة رقمية", kind: "legacy", status: "soon" },
  { slug: "labs", letter: "L", oldDomain: "labs.ly", name: "Labs", nameAr: "مختبر", kind: "legacy", status: "soon" },
  { slug: "logo", letter: "L", oldDomain: "logo.to.com.ly", name: "Logo Factory", nameAr: "تصميم الشعارات", kind: "external", status: "live", href: "https://logo.to.com.ly" },

  { slug: "mean", letter: "M", oldDomain: "mean.com.ly", name: "Mean", nameAr: "آلة حاسبة", kind: "legacy", status: "soon" },

  { slug: "n", letter: "N", oldDomain: "n.com.ly", name: "N", nameAr: "صانع PWA", kind: "legacy", status: "soon" },

  { slug: "order", letter: "O", oldDomain: "order.com.ly", name: "Order", nameAr: "عقارات", kind: "legacy", status: "soon" },

  { slug: "p", letter: "P", oldDomain: "p.com.ly", name: "P", nameAr: "تشخيص السيارات", kind: "legacy", status: "live", note: "كان سابقاً: p.com.ly" },

  { slug: "r", letter: "R", oldDomain: "r.com.ly", name: "R Drone", nameAr: "حرب الدرونز", kind: "legacy", status: "soon" },
  { slug: "rain", letter: "R", oldDomain: "rain.ly", name: "Rain", nameAr: "رادار المطر", kind: "legacy", status: "soon" },
  { slug: "race", letter: "R", oldDomain: "race.to.com.ly", name: "Naboo Hydro-GP", nameAr: "سباق فضائي", kind: "external", status: "live", href: "https://race.to.com.ly" },

  { slug: "s", letter: "S", oldDomain: "s.com.ly", name: "S-Scan", nameAr: "ماسح QR/OCR", kind: "legacy", status: "soon" },
  { slug: "sky", letter: "S", oldDomain: "sky.to.com.ly", name: "Open Sky", nameAr: "رادار الطيران", kind: "external", status: "live", href: "https://sky.to.com.ly" },

  { slug: "t", letter: "T", oldDomain: "t.com.ly", name: "T", nameAr: "عارض PDF", kind: "legacy", status: "soon" },
  { slug: "tank", letter: "T", oldDomain: "tank.plc.ly", name: "Tank", nameAr: "خزانات حديدية", kind: "legacy", status: "soon" },
  { slug: "tools", letter: "T", oldDomain: "tools.to.com.ly", name: "Web Tools", nameAr: "أدوات المطورين", kind: "external", status: "live", href: "https://tools.to.com.ly" },
  { slug: "templates", letter: "T", oldDomain: "templates.to.com.ly", name: "Blogger Themes", nameAr: "قوالب بلوجر", kind: "external", status: "live", href: "https://templates.to.com.ly" },

  { slug: "u", letter: "U", oldDomain: "u.com.ly", name: "U Engine", nameAr: "مولّد ستوك 3D", kind: "legacy", status: "soon" },
  { slug: "unit", letter: "U", oldDomain: "unit.ly", name: "Unit", nameAr: "نطاق", kind: "legacy", status: "soon" },

  { slug: "v", letter: "V", oldDomain: "v.com.ly", name: "V Vault", nameAr: "الموثق الآمن", kind: "legacy", status: "soon" },
  { slug: "vs", letter: "V", oldDomain: "vs.com.ly", name: "VS", nameAr: "عارض PDF", kind: "legacy", status: "soon" },

  { slug: "way", letter: "W", oldDomain: "way.com.ly", name: "Way", nameAr: "مولّد مباني", kind: "legacy", status: "soon" },
  { slug: "well", letter: "W", oldDomain: "well.ly", name: "Well", nameAr: "نطاق", kind: "legacy", status: "soon" },
  { slug: "whisper", letter: "W", oldDomain: "whisper.com.ly", name: "Whisper", nameAr: "الطلاقة", kind: "legacy", status: "soon" },
  { slug: "word", letter: "W", oldDomain: "word.com.ly", name: "Word", nameAr: "القاموس السريع", kind: "legacy", status: "soon" },
];

export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function projectsByLetter(letter: string) {
  return PROJECTS.filter((p) => p.letter === letter);
}

export function projectHref(p: Project) {
  if (p.kind === "external" && p.href) return p.href;
  if (p.status === "live" && p.kind === "app") return `?app=${p.slug}`;
  if (p.status === "live" && p.kind === "legacy") return `/legacy/${p.slug}/`;
  return `?preview=${p.slug}`;
}
