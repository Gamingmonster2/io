export type Risk = "high" | "medium" | "haram" | "check" | "safe";

export interface AdditiveInfo {
  code: string;
  ar: string;
  en: string;
  risk: Risk;
  descAr: string;
  descEn: string;
}

export const ADDITIVES: Record<string, AdditiveInfo> = {
  e102: { code: "E102", ar: "تارتازين", en: "Tartrazine", risk: "high", descAr: "ملون أصفر. قد يسبب فرط نشاط.", descEn: "Yellow color. May cause hyperactivity." },
  e120: { code: "E120", ar: "كارمين", en: "Carmine", risk: "haram", descAr: "صبغة حشرات (حرام/حساسية).", descEn: "Insect dye (Haram/Allergy)." },
  e129: { code: "E129", ar: "أحمر ألورا", en: "Allura Red", risk: "medium", descAr: "صبغة حمراء محظورة في أوروبا.", descEn: "Red dye banned in parts of EU." },
  e250: { code: "E250", ar: "نتريت الصوديوم", en: "Sodium Nitrite", risk: "high", descAr: "مادة حافظة للحوم (مسرطن محتمل).", descEn: "Meat preservative (Potential carcinogen)." },
  e330: { code: "E330", ar: "حمض الستريك", en: "Citric Acid", risk: "safe", descAr: "آمن وطبيعي.", descEn: "Safe and natural." },
  e441: { code: "E441", ar: "جيلاتين", en: "Gelatin", risk: "check", descAr: "قد يكون خنزير أو بقر غير مذكى.", descEn: "Could be pork or non-halal beef." },
  e621: { code: "E621", ar: "جلوتامات الصوديوم", en: "MSG", risk: "medium", descAr: "محسن نكهة.", descEn: "Flavor enhancer." },
  e951: { code: "E951", ar: "أسبارتام", en: "Aspartame", risk: "medium", descAr: "محلي صناعي.", descEn: "Artificial sweetener." },
  e407: { code: "E407", ar: "كاراجينان", en: "Carrageenan", risk: "medium", descAr: "مكثف قوام.", descEn: "Thickener." },
  e471: { code: "E471", ar: "أحادي الجليسريد", en: "E471", risk: "check", descAr: "قد يكون مصدر حيواني.", descEn: "Could be animal origin." },
};

export const HARAM_KEYWORDS = [
  "pork", "lard", "ham", "bacon", "hog", "boar", "swine",
  "alcohol", "wine", "beer", "rum", "liquor",
  "gelatin", "pepsin", "rennet", "cochineal", "carmine",
  "خنزير", "دهن", "شحم", "كحول", "نبيذ", "بيرة", "جيلاتين",
];

export const EXAMPLES = ["E120", "E102", "Nutella", "Cola", "E330"];
