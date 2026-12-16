import { useState } from "react";
import { ADDITIVES } from "./data/additives";
import { I18N, type Lang } from "./i18n";

export interface Product {
  name: string;
  brand: string;
  ingredients: string;
  additives: string[];
}

export type LookupState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "found"; product: Product }
  | { status: "notfound"; query: string };

interface OFFProduct {
  product_name?: string;
  product_name_en?: string;
  product_name_ar?: string;
  brands?: string;
  ingredients_text?: string;
  ingredients_text_ar?: string;
  additives_tags?: string[];
}

export function useProductLookup(lang: Lang) {
  const [state, setState] = useState<LookupState>({ status: "idle" });

  async function lookup(raw: string) {
    const query = raw.trim();
    if (!query) return;
    setState({ status: "loading" });

    if (/^e\d{3,4}$/i.test(query)) {
      const code = query.toLowerCase();
      const info = ADDITIVES[code];
      const t = I18N[lang];
      setState({
        status: "found",
        product: {
          name: `${t.analysis_title}: ${code.toUpperCase()}`,
          brand: lang === "ar" ? "بحث يدوي" : "Manual Search",
          ingredients: info
            ? lang === "ar"
              ? info.descAr
              : info.descEn
            : "No data available in quick DB.",
          additives: [`en:${code}`],
        },
      });
      return;
    }

    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/api/v0/product/${encodeURIComponent(query)}.json`,
      );
      const data = (await response.json()) as { status?: number | string; product?: OFFProduct };

      if ((data.status === 1 || data.status === "1") && data.product) {
        const p = data.product;
        const name =
          (lang === "ar" ? p.product_name_ar || p.product_name_en : p.product_name_en || p.product_name) ||
          p.product_name ||
          (lang === "ar" ? "منتج غير معروف" : "Unknown Product");
        const ingredients =
          (lang === "ar" ? p.ingredients_text_ar : p.ingredients_text) ||
          p.ingredients_text ||
          (lang === "ar" ? "النص غير متوفر" : "Text not available");

        setState({
          status: "found",
          product: {
            name,
            brand: p.brands || "",
            ingredients,
            additives: p.additives_tags || [],
          },
        });
      } else {
        setState({ status: "notfound", query });
      }
    } catch {
      setState({ status: "notfound", query });
    }
  }

  function reset() {
    setState({ status: "idle" });
  }

  return { state, lookup, reset };
}
