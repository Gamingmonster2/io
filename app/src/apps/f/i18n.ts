export type Lang = "ar" | "en";

export interface Dict {
  hero_title_1: string;
  hero_title_2: string;
  hero_title_3: string;
  hero_desc: string;
  search_btn: string;
  show_results: string;
  loading: string;
  not_found_title: string;
  not_found_desc: string;
  search_google: string;
  search_youtube: string;
  result_badge: string;
  additives_label: string;
  alert_processed_title: string;
  alert_processed_desc: string;
  alert_haram_title: string;
  ingredients_title: string;
  analysis_title: string;
  scanner_title: string;
  footer_about: string;
  footer_terms: string;
  footer_contact: string;
  footer_cookies: string;
  footer_disclaimer: string;
  install: string;
  clean_product: string;
  risk_high: string;
  risk_medium: string;
  risk_haram: string;
  risk_safe: string;
  unknown: string;
  additive: string;
  haram_found: string;
  try_examples: string;
}

export const I18N: Record<Lang, Dict> = {
  ar: {
    hero_title_1: "اكتشف خبايا",
    hero_title_2: "طعامك",
    hero_title_3: "قبل تناوله",
    hero_desc: "فحص فوري للمواد المضافة (E-Numbers)، المكونات المحرمة، والمخاطر الصحية.",
    search_btn: "فحص",
    show_results: "إظهار النتائج",
    loading: "جاري تحليل المكونات...",
    not_found_title: "لم نجد هذا المنتج",
    not_found_desc: "يمكنك البحث عنه مباشرة عبر المصادر الخارجية:",
    search_google: "بحث في جوجل",
    search_youtube: "شرح فيديو",
    result_badge: "نتائج الفحص",
    additives_label: "المواد المضافة",
    alert_processed_title: "تنبيه: نمط غذائي غير صحي",
    alert_processed_desc: "يحتوي هذا المنتج على أكثر من 4 مواد مضافة (Ultra-processed).",
    alert_haram_title: "تحذير شرعي / صحي",
    ingredients_title: "المكونات",
    analysis_title: "تحليل المواد المضافة",
    scanner_title: "الماسح الضوئي",
    footer_about: "من نحن",
    footer_terms: "شروط الاستخدام",
    footer_contact: "اتصل بنا",
    footer_cookies: "سياسة الارتباط",
    footer_disclaimer: "البيانات مستمدة من OpenFoodFacts. هذا التطبيق للأغراض التوعوية.",
    install: "تثبيت",
    clean_product: "لا توجد مواد مضافة مسجلة (منتج نظيف)",
    risk_high: "خطر / تجنب",
    risk_medium: "تحذير",
    risk_haram: "شبهة شرعية",
    risk_safe: "آمن",
    unknown: "غير معروف",
    additive: "مادة مضافة",
    haram_found: "تم العثور على مكونات مشبوهة: ",
    try_examples: "جرب هذه الأمثلة:",
  },
  en: {
    hero_title_1: "Discover Your",
    hero_title_2: "Food's",
    hero_title_3: "Secrets",
    hero_desc: "Instant scan for E-Numbers, Haram ingredients, and health risks.",
    search_btn: "Check",
    show_results: "Show Results",
    loading: "Analyzing ingredients...",
    not_found_title: "Product Not Found",
    not_found_desc: "Search directly via external sources:",
    search_google: "Search Google",
    search_youtube: "Video Review",
    result_badge: "Scan Results",
    additives_label: "Additives",
    alert_processed_title: "Alert: Ultra Processed",
    alert_processed_desc: "This product contains more than 4 additives.",
    alert_haram_title: "Haram / Health Alert",
    ingredients_title: "Ingredients",
    analysis_title: "Additives Analysis",
    scanner_title: "Scanner",
    footer_about: "About Us",
    footer_terms: "Terms of Use",
    footer_contact: "Contact",
    footer_cookies: "Cookies Policy",
    footer_disclaimer: "Data from OpenFoodFacts. For educational purposes only.",
    install: "Install",
    clean_product: "No additives recorded (Clean Label)",
    risk_high: "High Risk",
    risk_medium: "Warning",
    risk_haram: "Haram/Doubtful",
    risk_safe: "Safe",
    unknown: "Unknown",
    additive: "Additive",
    haram_found: "Suspicious ingredients found: ",
    try_examples: "Try these examples:",
  },
};
