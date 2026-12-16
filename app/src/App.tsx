import { lazy, Suspense, useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Search } from "lucide-react";
import { LETTERS, PROJECTS, projectHref, projectsByLetter, type Project } from "./data/projects";

const FApp = lazy(() => import("./apps/f"));

function statusLabel(status: Project["status"]) {
  if (status === "live") return "جاهز";
  if (status === "legacy") return "نسخة أصلية";
  return "قريباً";
}

function ProjectRow({ project }: { project: Project }) {
  const href = projectHref(project);
  const disabled = project.status === "soon";
  const content = (
    <>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate font-bold">{project.name}</span>
          <span className="text-xs text-neutral-400">{project.nameAr}</span>
        </div>
        <div className="mt-0.5 text-[11px] text-neutral-500" dir="ltr">
          {project.oldDomain} → {project.slug}.to.com.ly
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
            project.status === "live"
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
              : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800"
          }`}
        >
          {statusLabel(project.status)}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400" />
      </div>
    </>
  );

  if (disabled) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-neutral-200 px-3 py-2 opacity-70 dark:border-neutral-800">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-3 py-2 transition hover:border-emerald-400 hover:bg-emerald-50/40 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-emerald-950/20"
    >
      {content}
    </a>
  );
}

function LetterCard({ letter }: { letter: string }) {
  const items = projectsByLetter(letter);
  const hasLive = items.some((p) => p.status === "live");
  return (
    <section
      id={`letter-${letter.toLowerCase()}`}
      className={`rounded-3xl border p-4 shadow-sm ${
        items.length
          ? "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
          : "border-dashed border-neutral-200 bg-neutral-50/60 dark:border-neutral-900 dark:bg-neutral-950/40"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl font-black ${
              hasLive
                ? "bg-emerald-600 text-white"
                : items.length
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "bg-neutral-200 text-neutral-400 dark:bg-neutral-800 dark:text-neutral-600"
            }`}
          >
            {letter}
          </div>
          <div>
            <p className="text-sm font-bold">{letter}</p>
            <p className="text-[11px] text-neutral-500">{items.length ? `${items.length} مشروع` : "فارغ"}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {items.length ? (
          items.map((p) => <ProjectRow key={p.slug} project={p} />)
        ) : (
          <div className="rounded-xl border border-dashed border-neutral-200 px-3 py-4 text-center text-xs text-neutral-400 dark:border-neutral-800">
            لا يوجد مشروع لهذا الحرف بعد
          </div>
        )}
      </div>
    </section>
  );
}

function Home() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return null;
    return PROJECTS.filter(
      (p) =>
        p.slug.includes(s) ||
        p.oldDomain.toLowerCase().includes(s) ||
        p.name.toLowerCase().includes(s) ||
        p.nameAr.includes(q.trim()),
    );
  }, [q]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-10 md:px-8">
      <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.25em] text-emerald-600">TO.COM.LY</p>
          <h1 className="text-4xl font-black tracking-tight md:text-5xl">المركز</h1>
          <p className="mt-3 max-w-2xl text-sm text-neutral-500">
            كل المشاريع القديمة في مكان واحد. الترتيب أبجدي (A–Z): كل حرف صندوق، وداخله المشاريع المرتبطة به.
            النطاق الفرعي الجديد: <span dir="ltr" className="font-semibold">[name].to.com.ly</span>
          </p>
        </div>
        <div className="w-full max-w-sm">
          <label className="relative block">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن مشروع أو نطاق..."
              className="h-11 w-full rounded-2xl border border-neutral-200 bg-white ps-9 pe-4 text-sm outline-none focus:border-emerald-400 dark:border-neutral-800 dark:bg-neutral-900"
            />
          </label>
          <div className="mt-2 text-[11px] text-neutral-500">
            {PROJECTS.filter((p) => p.status === "live").length} جاهز / {PROJECTS.length} مشروع
          </div>
        </div>
      </header>

      {filtered ? (
        <section className="mb-10">
          <h2 className="mb-3 text-sm font-bold text-neutral-500">نتائج البحث</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
            {!filtered.length && <p className="text-sm text-neutral-500">لا توجد نتيجة.</p>}
          </div>
        </section>
      ) : (
        <div className="mb-8 flex flex-wrap gap-2" dir="ltr">
          {LETTERS.map((l) => {
            const count = projectsByLetter(l).length;
            return (
              <a
                key={l}
                href={`#letter-${l.toLowerCase()}`}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                  count
                    ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                    : "bg-neutral-100 text-neutral-400 dark:bg-neutral-900 dark:text-neutral-600"
                }`}
              >
                {l}
              </a>
            );
          })}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {LETTERS.map((letter) => (
          <LetterCard key={letter} letter={letter} />
        ))}
      </div>

      <footer className="mt-14 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>TO.COM.LY — مركز المشاريع. نسخة تجريبية قبل الربط بالنطاق المخصص على Cloudflare.</p>
          <a
            href="https://github.com/Gamingmonster2/io"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold hover:text-neutral-900 dark:hover:text-white"
          >
            المستودع <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </main>
  );
}

function LegacyFrame({ slug }: { slug: string }) {
  const project = PROJECTS.find((p) => p.slug === slug);
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-5 py-10">
      <a href="/" className="text-sm font-semibold text-emerald-600 hover:underline">← العودة للمركز</a>
      <div className="mt-6 rounded-3xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
        <p className="text-xs font-bold tracking-widest text-neutral-400" dir="ltr">{project?.oldDomain ?? slug}</p>
        <h1 className="mt-2 text-3xl font-black">{project?.name ?? slug}</h1>
        <p className="mt-3 text-neutral-500">
          هذا المشروع لم يُنقل بعد. ضع ملفه الثابت في{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs dark:bg-neutral-800" dir="ltr">
            app/public/legacy/{slug}/index.html
          </code>{" "}
          وسيظهر تلقائياً.
        </p>
        {project?.note && <p className="mt-4 text-sm text-emerald-700">{project.note}</p>}
      </div>
    </main>
  );
}

export default function App() {
  const host = window.location.hostname;
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("app");
  const preview = params.get("preview");
  const app = requested || (host.startsWith("f.") ? "f" : null);

  if (app === "f") {
    return (
      <Suspense fallback={<div className="p-10 text-center font-bold">جاري التحميل...</div>}>
        <FApp />
      </Suspense>
    );
  }

  if (preview) return <LegacyFrame slug={preview} />;

  return <Home />;
}
