import { Delete, ScanLine, Search } from "lucide-react";
import { EXAMPLES } from "../data/additives";
import type { Dict, Lang } from "../i18n";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onScan: () => void;
  t: Dict;
  lang: Lang;
  busy: boolean;
}

const KEYS = ["1", "2", "3", "E", "4", "5", "6", "7", "8", "9", "0", "del"];

export function SearchPanel({ value, onChange, onSubmit, onScan, t, lang, busy }: Props) {
  function press(key: string) {
    if (key === "del") onChange(value.slice(0, -1));
    else onChange(value + key);
  }

  return (
    <div className="space-y-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={lang === "ar" ? "باركود أو رقم مضاف (مثال E120)" : "Barcode or E-number (e.g. E120)"}
          dir="ltr"
          className="h-14 flex-1 rounded-2xl border border-neutral-200 bg-white/80 px-5 text-lg font-semibold tracking-wide outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:ring-emerald-950"
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-7 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500 disabled:opacity-60"
        >
          <Search className="h-5 w-5" />
          {t.search_btn}
        </button>
        <button
          type="button"
          onClick={onScan}
          aria-label={t.scanner_title}
          className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-5 font-bold transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800"
        >
          <ScanLine className="h-5 w-5" />
          <span className="hidden sm:inline">{t.scanner_title}</span>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-neutral-500">{t.try_examples}</span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            onClick={() => onChange(example)}
            className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-bold transition hover:border-emerald-400 hover:text-emerald-600 dark:border-neutral-800 dark:bg-neutral-900"
          >
            {example}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-2" dir="ltr">
        {KEYS.map((key) => (
          <button
            key={key}
            onClick={() => press(key)}
            className={cn(
              "h-11 rounded-xl border border-neutral-200 bg-white text-sm font-bold transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800",
              key === "E" && "text-emerald-600",
            )}
          >
            {key === "del" ? <Delete className="mx-auto h-4 w-4" /> : key}
          </button>
        ))}
      </div>
    </div>
  );
}
