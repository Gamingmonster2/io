import { useCallback, useEffect, useState } from "react";
import { Languages, Moon, RotateCcw, Sun, Trees } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import { BarcodeScanner } from "./components/BarcodeScanner";
import { ProductResult } from "./components/ProductResult";
import { SearchPanel } from "./components/SearchPanel";
import { I18N, type Lang } from "./i18n";
import { useProductLookup } from "./useProductLookup";

const THEMES = ["theme-light", "theme-dark", "theme-olive"] as const;

export default function FApp() {
  const [lang, setLang] = useState<Lang>(() =>
    localStorage.getItem("f_lang") === "en" ? "en" : "ar",
  );
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem("f_theme") || "theme-light";
    const index = THEMES.indexOf(saved as (typeof THEMES)[number]);
    return index < 0 ? 0 : index;
  });
  const [query, setQuery] = useState("");
  const [scanning, setScanning] = useState(false);

  const t = I18N[lang];
  const { state, lookup, reset } = useProductLookup(lang);

  useEffect(() => {
    localStorage.setItem("f_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    const theme = THEMES[themeIndex];
    localStorage.setItem("f_theme", theme);
    document.documentElement.classList.toggle("dark", theme === "theme-dark");
    document.documentElement.classList.toggle("olive", theme === "theme-olive");
  }, [themeIndex]);

  const onScanResult = useCallback(
    (code: string) => {
      setQuery(code);
      setScanning(false);
      void lookup(code);
    },
    [lookup],
  );
  const closeScanner = useCallback(() => setScanning(false), []);

  const busy = state.status === "loading";

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-background to-background pb-16 dark:from-emerald-950/30">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-5 py-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-xl font-black text-white shadow-lg">
            F
          </span>
          <div>
            <h1 className="text-xl font-black leading-tight">F-Checker</h1>
            <p className="text-xs opacity-50" dir="ltr">f.to.com.ly</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="inline-flex h-10 items-center gap-1 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-bold dark:border-neutral-800 dark:bg-neutral-900"
          >
            <Languages className="h-4 w-4" />
            {lang === "ar" ? "EN" : "ع"}
          </button>
          <button
            onClick={() => setThemeIndex((i) => (i + 1) % THEMES.length)}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-neutral-200 bg-white px-3 dark:border-neutral-800 dark:bg-neutral-900"
            aria-label="theme"
          >
            {themeIndex === 0 ? <Sun className="h-4 w-4" /> : themeIndex === 1 ? <Moon className="h-4 w-4" /> : <Trees className="h-4 w-4" />}
          </button>
          {state.status !== "idle" && (
            <button
              onClick={() => {
                setQuery("");
                reset();
              }}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-neutral-200 bg-white px-3 dark:border-neutral-800 dark:bg-neutral-900"
              aria-label="reset"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-5">
        <BlurFade>
          <div className="text-center">
            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              {t.hero_title_1} <span className="text-emerald-600">{t.hero_title_2}</span> {t.hero_title_3}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm opacity-70 md:text-base">{t.hero_desc}</p>
          </div>
        </BlurFade>

        <MagicCard
          className="rounded-3xl bg-background p-6 shadow-xl md:p-8"
          gradientFrom="#10b981"
          gradientTo="#3b82f6"
        >
          <SearchPanel
            value={query}
            onChange={setQuery}
            onSubmit={() => void lookup(query)}
            onScan={() => setScanning(true)}
            t={t}
            lang={lang}
            busy={busy}
          />
        </MagicCard>

        {state.status === "loading" && (
          <div className="flex items-center justify-center gap-3 py-12 text-emerald-600">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span className="font-bold">{t.loading}</span>
          </div>
        )}

        {state.status === "found" && (
          <ProductResult product={state.product} t={t} lang={lang} />
        )}

        {state.status === "notfound" && (
          <BlurFade className="rounded-3xl border border-neutral-200 bg-white p-8 text-center dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-2xl font-black">{t.not_found_title}</h2>
            <p className="mt-2 text-sm opacity-70">{t.not_found_desc}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={`https://www.google.com/search?q=${encodeURIComponent((lang === "ar" ? "مكونات منتج غذائي " : "food product ingredients ") + state.query)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white"
              >
                {t.search_google}
              </a>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent((lang === "ar" ? "مراجعة منتج " : "review product ") + state.query)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-neutral-200 px-5 py-3 text-sm font-bold dark:border-neutral-800"
              >
                {t.search_youtube}
              </a>
            </div>
          </BlurFade>
        )}
      </main>

      <footer className="mx-auto mt-16 max-w-4xl px-5 text-center text-xs opacity-60">
        <div className="mb-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-left" dir="rtl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <strong className="text-sm opacity-100">📚 مقالات فاحص الغذاء</strong>
            <a href="https://to.com.ly/articles?project=f" className="font-bold text-emerald-400 opacity-100 hover:underline">كل مقالات الموقع ←</a>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <a href="https://to.com.ly/articles/e120-additive-guide" className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 opacity-100 hover:bg-emerald-500/20">المضاف E120: ماذا يعني هذا الرمز في طعامك؟</a>
            <a href="https://to.com.ly/articles/food-additives-explained" dir="ltr" className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 opacity-100 hover:bg-emerald-500/20">Food Additives Explained: What E-Numbers Actually Mean</a>
          </div>
        </div>
        <p>{t.footer_disclaimer}</p>
        <a href="https://donatr.ee/sayfe" target="_blank" rel="noreferrer" className="mt-2 inline-block underline">
          Support Developer
        </a>
      </footer>

      {scanning && <BarcodeScanner t={t} onResult={onScanResult} onClose={closeScanner} />}
    </div>
  );
}
