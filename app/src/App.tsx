import { lazy, Suspense, useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Search } from "lucide-react";
import { LETTERS, PROJECTS, projectHref, projectsByLetter, type Project } from "./data/projects";

const FApp = lazy(() => import("./apps/f"));

function statusLabel(p: Project) {
  if (p.kind === "external") return "رابط";
  if (p.status === "live" && p.kind === "legacy") return "نسخة";
  if (p.status === "live") return "جاهز";
  return "قريباً";
}

function ProjectRow({ project }: { project: Project }) {
  const href = projectHref(project);
  const disabled = project.status === "soon";
  const external = project.kind === "external";
  const content = (
    <>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate font-bold text-white">{project.name}</span>
          <span className="text-xs text-neutral-400">{project.nameAr}</span>
        </div>
        <div className="mt-0.5 font-mono text-[11px] text-neutral-500" dir="ltr">
          {external ? project.oldDomain : `${project.oldDomain} → ${project.slug}.to.com.ly`}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
            project.status === "live"
              ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
              : "bg-white/5 text-neutral-500 ring-1 ring-white/10"
          }`}
        >
          {statusLabel(project)}
        </span>
        {external ? <ExternalLink className="h-3.5 w-3.5 shrink-0 text-neutral-500" /> : <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500" />}
      </div>
    </>
  );

  if (disabled) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/10 px-3 py-2 opacity-60">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141414] px-3 py-2 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#1a1a1a]"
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
      className={`rounded-2xl border p-4 ${
        items.length ? "border-white/10 bg-[#0f0f0f]" : "border-dashed border-white/5 bg-white/[0.02]"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl font-black ${
              hasLive ? "bg-emerald-600 text-white shadow-[0_0_30px_rgba(16,185,129,0.25)]" : items.length ? "bg-white text-black" : "bg-white/5 text-neutral-600"
            }`}
          >
            {letter}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{letter}</p>
            <p className="text-[11px] text-neutral-500">{items.length ? `${items.length} مشروع` : "فارغ"}</p>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {items.length ? (
          items.map((p) => <ProjectRow key={p.slug} project={p} />)
        ) : (
          <div className="rounded-xl border border-dashed border-white/10 px-3 py-4 text-center text-xs text-neutral-600">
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
    <main className="min-h-screen bg-[#050505] text-[#d1d1d1]">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <header className="mb-16 text-center">
          <p className="mb-3 text-[11px] font-bold tracking-[0.35em] text-neutral-500">DECENTRALIZED DIGITAL INFRASTRUCTURE</p>
          <h1 className="text-7xl font-black tracking-[0.28em] text-white md:text-8xl">TO</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-neutral-500">
            المركز الأبجدي للمشاريع. كل حرف صندوق، وداخله المشاريع والروابط القديمة حتى لا تضيع.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <label className="relative block">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="ابحث عن مشروع أو نطاق..."
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0f0f0f] ps-10 pe-4 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-white/25"
              />
            </label>
            <div className="mt-2 text-[11px] text-neutral-500">
              {PROJECTS.filter((p) => p.status === "live").length} جاهز/رابط · {PROJECTS.length} عنصر
            </div>
          </div>
        </header>

        {filtered ? (
          <section className="mb-10">
            <h2 className="mb-4 border-r-4 border-emerald-500 bg-white/[0.02] px-4 py-2 text-sm font-bold text-white">نتائج البحث</h2>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProjectRow key={p.slug} project={p} />
              ))}
              {!filtered.length && <p className="text-sm text-neutral-500">لا توجد نتيجة.</p>}
            </div>
          </section>
        ) : (
          <div className="mb-10 flex flex-wrap justify-center gap-2" dir="ltr">
            {LETTERS.map((l) => {
              const count = projectsByLetter(l).length;
              return (
                <a
                  key={l}
                  href={`#letter-${l.toLowerCase()}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                    count ? "bg-white text-black hover:bg-neutral-200" : "bg-white/5 text-neutral-600 hover:bg-white/10"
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

        <footer className="mt-20 border-t border-white/10 pt-8 text-center text-[11px] tracking-widest text-neutral-600">
          <p>TO.COM.LY &copy; 2026 | BUILT FOR THE FUTURE</p>
          <p className="mt-2 text-neutral-700">النسخة التجريبية — الروابط القديمة محفوظة، والمشاريع تُنقل تدريجياً.</p>
        </footer>
      </div>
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
