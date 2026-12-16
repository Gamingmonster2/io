import { lazy, Suspense } from "react";
import { ArrowUpRight, LayoutGrid } from "lucide-react";

const FApp = lazy(() => import("./apps/f"));

const sections = [
  { label: "الغذاء", subdomain: "f.to.com.ly", status: "قيد البناء" },
  { label: "السيارات", subdomain: "p.to.com.ly", status: "قريباً" },
  { label: "الجغرافيا", subdomain: "g.to.com.ly", status: "قريباً" },
  { label: "التصميم", subdomain: "b.to.com.ly", status: "قريباً" },
  { label: "المسح", subdomain: "s.to.com.ly", status: "قريباً" },
  { label: "الستوك", subdomain: "u.to.com.ly", status: "قريباً" },
  { label: "الأدوات", subdomain: "n.to.com.ly", status: "قريباً" },
  { label: "الصوت", subdomain: "h.to.com.ly", status: "قريباً" },
  { label: "المصروفات", subdomain: "i.to.com.ly", status: "قريباً" },
  { label: "الموسوعة", subdomain: "k.to.com.ly", status: "قريباً" },
];

export default function App() {
  const host = window.location.hostname;
  const requested = new URLSearchParams(window.location.search).get("app");
  const app = requested || (host === "f.to.com.ly" ? "f" : null);

  if (app === "f") {
    return (
      <Suspense fallback={<div className="p-10 text-center font-bold">جاري التحميل...</div>}>
        <FApp />
      </Suspense>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <header className="mb-12 flex items-center gap-3">
        <LayoutGrid className="h-7 w-7" />
        <div>
          <h1 className="text-3xl font-black tracking-tight">to.com.ly</h1>
          <p className="text-sm text-neutral-500">مركز المشاريع — النسخة المحلية</p>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((item) => (
          <a
            key={item.subdomain}
            href={`https://${item.subdomain}`}
            className="group rounded-2xl border border-neutral-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-bold">{item.label}</h2>
              <ArrowUpRight className="h-4 w-4 text-neutral-400 transition group-hover:text-neutral-900 dark:group-hover:text-white" />
            </div>
            <p className="mt-2 text-sm text-neutral-500" dir="ltr">
              {item.subdomain}
            </p>
            <p className="mt-4 text-xs font-semibold text-emerald-600">{item.status}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
