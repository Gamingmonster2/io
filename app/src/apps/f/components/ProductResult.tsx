import { useMemo } from "react";
import { Ban, Check, FlaskConical, ShieldAlert, Skull, TriangleAlert } from "lucide-react";
import { ADDITIVES, HARAM_KEYWORDS, type Risk } from "../data/additives";
import type { Dict, Lang } from "../i18n";
import type { Product } from "../useProductLookup";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

interface Props {
  product: Product;
  t: Dict;
  lang: Lang;
}

const RISK_STYLE: Record<Risk, { pill: string; icon: typeof Skull; label: keyof Dict }> = {
  high: { pill: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300", icon: Skull, label: "risk_high" },
  medium: { pill: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300", icon: TriangleAlert, label: "risk_medium" },
  haram: { pill: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300", icon: Ban, label: "risk_haram" },
  check: { pill: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300", icon: Ban, label: "risk_haram" },
  safe: { pill: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300", icon: Check, label: "risk_safe" },
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  );
}

export function ProductResult({ product, t, lang }: Props) {
  const codes = product.additives.map((item) => item.replace("en:", "").toLowerCase());

  const { highlighted, foundRisks } = useMemo(() => {
    let text = escapeHtml(product.ingredients);
    const risks: string[] = [];
    HARAM_KEYWORDS.forEach((keyword) => {
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escaped})`, "gi");
      if (regex.test(text)) {
        risks.push(keyword);
        text = text.replace(regex, '<mark class="rounded bg-red-200 px-0.5 text-red-900">$1</mark>');
      }
    });
    return { highlighted: text, foundRisks: risks };
  }, [product.ingredients]);

  codes.forEach((code) => {
    const info = ADDITIVES[code];
    if (info && (info.risk === "haram" || info.risk === "check")) {
      foundRisks.push(lang === "ar" ? info.ar : info.en);
    }
  });

  const uniqueRisks = [...new Set(foundRisks)];
  const ultraProcessed = codes.length > 4;

  return (
    <BlurFade delay={0.05} className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <span className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {t.result_badge}
          </span>
          <h2 className="text-2xl font-black md:text-3xl" dir="auto">{product.name}</h2>
          {product.brand && <p className="mt-1 opacity-70">{product.brand}</p>}
        </div>
        <div className="rounded-2xl bg-neutral-100 px-5 py-3 text-center dark:bg-neutral-800">
          <p className="text-xs font-bold opacity-60">{t.additives_label}</p>
          <NumberTicker value={codes.length} className="text-3xl font-black text-emerald-600" />
        </div>
      </div>

      {ultraProcessed && (
        <div className="flex gap-3 rounded-2xl border-s-4 border-amber-500 bg-amber-50 p-4 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <TriangleAlert className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-bold">{t.alert_processed_title}</p>
            <p className="text-sm opacity-80">{t.alert_processed_desc}</p>
          </div>
        </div>
      )}

      {uniqueRisks.length > 0 && (
        <div className="flex gap-3 rounded-2xl border-s-4 border-red-600 bg-red-50 p-4 text-red-900 dark:bg-red-950/40 dark:text-red-200">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-bold">{t.alert_haram_title}</p>
            <p className="text-sm font-semibold opacity-90">
              {t.haram_found}{uniqueRisks.join(", ")}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-3 font-black">{t.ingredients_title}</h3>
        <p className="leading-8 opacity-80" dangerouslySetInnerHTML={{ __html: highlighted }} />
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-4 font-black">{t.analysis_title}</h3>
        {codes.length === 0 ? (
          <p className="rounded-2xl bg-emerald-50 p-4 text-center font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            {t.clean_product} <Check className="inline h-4 w-4" />
          </p>
        ) : (
          <div className="space-y-2">
            {codes.map((code, index) => {
              const info = ADDITIVES[code];
              const style = info ? RISK_STYLE[info.risk] : null;
              const Icon = style?.icon ?? FlaskConical;
              return (
                <div
                  key={`${code}-${index}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 p-3 dark:border-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-black" dir="ltr">{code.toUpperCase()}</p>
                      <p className="text-xs opacity-70">
                        {info ? (lang === "ar" ? info.ar : info.en) : t.additive}
                      </p>
                    </div>
                  </div>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-bold", style?.pill ?? "bg-neutral-100")}>
                    {style ? t[style.label] : t.unknown}
                  </span>
                  {info && (
                    <p className="w-full border-t border-neutral-100 pt-2 text-xs opacity-70 dark:border-neutral-800">
                      {lang === "ar" ? info.descAr : info.descEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </BlurFade>
  );
}
