// عروض بروابط عمولة (Affiliate). أضف هنا فقط روابط حقيقية تملكها.
// القواعد:
// - الرابط يجب أن يكون رابط عمولة رسمياً (مع معرّف التتبع الخاص بك).
// - لا تضع منتجات لا تعرفها أو لا تثق بها.
// - tags تربط العرض بمشاريع المنصة (slug) ليظهر في مكانه المناسب لاحقاً.
export interface AffiliateOffer {
  id: string;
  title: string;
  desc: string;
  url: string;
  badge?: string;
  tags?: string[];
}

export const AFFILIATES: AffiliateOffer[] = [
  // مثال (احذف التعليق بعد وضع رابطك الحقيقي):
  // { id: "hosting", title: "استضافة مواقع سريعة", desc: "استضافة موثوقة للوحات التحكم والمواقع الصغيرة.", url: "https://example.com/?ref=YOUR_ID", badge: "استضافة", tags: ["dev", "n"] },
];
