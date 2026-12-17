import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Search, ExternalLink, ArrowUpRight, Moon, Sun, LayoutGrid, Languages, FolderKanban } from "lucide-react";
import {
  PROJECTS, CATEGORIES, LETTERS, AR_LETTERS,
  projectHref, projectsByCategory, projectsByLetter, searchProjects, type Project, type Category
} from "./data/projects";

const FApp = lazy(() => import("./apps/f"));

type View = "categories" | "en" | "ar";
type Theme = "blue" | "dark";

function statusLabel(p: Project) {
  if (p.kind === "external") return "رابط";
  if (p.status === "live" && p.kind === "legacy") return "نسخة محفوظة";
  if (p.status === "live") return "جاهز";
  return "قريباً";
}

function Preview({ p }: { p: Project }) {
  const href = projectHref(p);
  const canEmbed = p.status === "live" && p.kind !== "external";
  return (
    <div className="relative mb-4 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 aspect-[16/10]">
      {canEmbed ? (
        <iframe
          title={p.name}
          src={href}
          loading="lazy"
          className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-[0.5] bg-white"
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl font-black text-white">{p.letter}</div>
            <div className="text-sm font-bold text-white/90">{p.nameAr}</div>
            <div className="mt-1 text-xs text-slate-400" dir="ltr">{p.oldDomain}</div>
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = projectHref(project);
  const disabled = project.status === "soon";
  const external = project.kind === "external";
  const badge = statusLabel(project);
  const inner = (
    <>
      <Preview p={project} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-white">{project.nameAr}</h3>
            <span className="text-sm text-slate-400">{project.name}</span>
          </div>
          <p className="mt-2 text-sm leading-7 text-slate-300">{project.desc}</p>
          <p className="mt-2 font-mono text-[11px] text-slate-500" dir="ltr">
            {external ? project.oldDomain : `${project.oldDomain} → ${project.slug}.to.com.ly`}
          </p>
          {project.note && <p className="mt-2 text-xs text-blue-300">{project.note}</p>}
        </div>
        <div className="shrink-0 text-slate-400">
          {external ? <ExternalLink className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${project.status === "live" ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30" : "bg-white/5 text-slate-400 ring-1 ring-white/10"}`}>
          {badge}
        </span>
        <span className="text-xs text-slate-500">{CATEGORIES.find((c) => c.id === project.category)?.name}</span>
      </div>
    </>
  );

  const cls = "group block rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.07]";
  if (disabled) return <div className={cls + " opacity-75"}>{inner}</div>;
  return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={cls}>{inner}</a>;
}

function Home() {
  const [q, setQ] = useState("");
  const [view, setView] = useState<View>("categories");
  const [theme, setTheme] = useState<Theme>("blue");
  const [cat, setCat] = useState<Category | "all">("all");

  const results = useMemo(() => searchProjects(q), [q]);
  const liveCount = PROJECTS.filter((p) => p.status === "live").length;

  const rootCls = theme === "dark" ? "bg-black text-white" : "bg-[#0f172a] text-slate-100";
  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  const muted = theme === "dark" ? "text-neutral-400" : "text-slate-400";

  const shownCategories = CATEGORIES.filter((c) => cat === "all" || c.id === cat);

  return (
    <main className={`min-h-screen ${rootCls}`} dir="rtl">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <header className="mb-10 rounded-[2rem] border border-white/10 bg-gradient-to-b from-blue-900/30 to-transparent p-6 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`mb-3 text-xs font-bold tracking-[0.35em] ${muted}`}>TO.COM.LY PLATFORM</p>
              <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">مركز TO</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                منصة تجمع مشاريعك وروابطك في مكان واحد. ابحث بالاسم، النطاق، الحرف، أو الفئة — وافتح المشروع مباشرة.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-blue-500/15 px-4 py-2 font-bold text-blue-200 ring-1 ring-blue-400/20">{liveCount} جاهز</span>
                <span className="rounded-full bg-white/5 px-4 py-2 font-bold text-slate-300 ring-1 ring-white/10">{PROJECTS.length} مشروع</span>
              </div>
            </div>
            <div className="flex gap-2 self-start">
              <button onClick={() => setTheme("blue")} className={`rounded-xl px-4 py-3 text-sm font-bold ${theme === "blue" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><Sun className="inline h-4 w-4 ml-1" />أزرق</button>
              <button onClick={() => setTheme("dark")} className={`rounded-xl px-4 py-3 text-sm font-bold ${theme === "dark" ? "bg-white text-black" : "bg-white/5 text-slate-300"}`}><Moon className="inline h-4 w-4 ml-1" />ليلي</button>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
            <label className="relative block">
              <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="ابحث: اسم المشروع، النطاق، حرف، فئة، وصف..."
                className={`h-14 w-full rounded-2xl border pr-12 pl-4 text-base text-white outline-none placeholder:text-slate-500 focus:border-blue-400 ${panel}`}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setView("categories")} className={`rounded-2xl px-4 py-3 text-sm font-bold ${view === "categories" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><FolderKanban className="inline h-4 w-4 ml-1" />الفئات</button>
              <button onClick={() => setView("ar")} className={`rounded-2xl px-4 py-3 text-sm font-bold ${view === "ar" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><Languages className="inline h-4 w-4 ml-1" />أ-ي</button>
              <button onClick={() => setView("en")} className={`rounded-2xl px-4 py-3 text-sm font-bold ${view === "en" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><LayoutGrid className="inline h-4 w-4 ml-1" />A-Z</button>
            </div>
          </div>
        </header>

        {q.trim() ? (
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-black text-white">نتائج البحث</h2>
              <span className={muted}>{results.length} نتيجة</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
            {!results.length && <div className={`rounded-2xl border p-8 text-center text-lg ${panel} ${muted}`}>لا توجد نتيجة مطابقة.</div>}
          </section>
        ) : view === "categories" ? (
          <>
            <div className="mb-8 flex flex-wrap gap-2">
              <button onClick={() => setCat("all")} className={`rounded-full px-4 py-2 text-sm font-bold ${cat === "all" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}>الكل</button>
              {CATEGORIES.map((c) => (
                <button key={c.id} onClick={() => setCat(c.id)} className={`rounded-full px-4 py-2 text-sm font-bold ${cat === c.id ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}>
                  {c.name} <span className="opacity-60">{projectsByCategory(c.id).length}</span>
                </button>
              ))}
            </div>
            <div className="space-y-12">
              {shownCategories.map((c) => {
                const items = projectsByCategory(c.id);
                if (!items.length) return null;
                return (
                  <section key={c.id} id={`cat-${c.id}`}>
                    <div className="mb-5 flex items-end justify-between border-r-4 border-blue-500 pr-4">
                      <div>
                        <h2 className="text-3xl font-black text-white">{c.name}</h2>
                        <p className={`mt-1 text-sm ${muted}`}>{c.hint}</p>
                      </div>
                      <span className={`text-sm ${muted}`}>{items.length} مشروع</span>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                      {items.map((p) => <ProjectCard key={p.slug} project={p} />)}
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        ) : view === "ar" ? (
          <div className="space-y-10">
            <div className="flex flex-wrap gap-2">
              {AR_LETTERS.map((l) => (
                <a key={l} href={`#ar-${l}`} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-sm font-bold text-slate-200 hover:bg-blue-600">{l}</a>
              ))}
            </div>
            <p className={`text-sm ${muted}`}>ترتيب أبجدي عربي (الاسم/التصنيف). للمشاريع الإنجليزية استخدم A-Z.</p>
            {CATEGORIES.map((c) => {
              const items = projectsByCategory(c.id);
              return (
                <section key={c.id} id={`ar-${c.name}`}>
                  <h2 className="mb-4 text-2xl font-black text-white">{c.name}</h2>
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{items.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex flex-wrap gap-2" dir="ltr">
              {LETTERS.map((l) => {
                const count = projectsByLetter(l).length;
                return <a key={l} href={`#letter-${l.toLowerCase()}`} className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${count ? "bg-white/10 text-white hover:bg-blue-600" : "bg-white/[0.03] text-slate-600"}`}>{l}</a>;
              })}
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {LETTERS.map((letter) => {
                const items = projectsByLetter(letter);
                return (
                  <section key={letter} id={`letter-${letter.toLowerCase()}`} className={`rounded-3xl border p-5 ${items.length ? "border-white/10 bg-white/[0.03]" : "border-dashed border-white/5 bg-transparent"}`}>
                    <div className="mb-4 flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl font-black ${items.length ? "bg-blue-600 text-white" : "bg-white/5 text-slate-600"}`}>{letter}</div>
                      <div><div className="font-bold text-white">حرف {letter}</div><div className={`text-xs ${muted}`}>{items.length || 0} مشروع</div></div>
                    </div>
                    <div className="space-y-3">
                      {items.map((p) => (
                        <a key={p.slug} href={projectHref(p)} target={p.kind === "external" ? "_blank" : undefined} rel={p.kind === "external" ? "noreferrer" : undefined}
                          className="block rounded-2xl border border-white/10 bg-black/20 p-3 hover:border-blue-400/40">
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-bold text-white">{p.nameAr} <span className="text-sm font-normal text-slate-400">{p.name}</span></div>
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${p.status === "live" ? "bg-emerald-500/15 text-emerald-300" : "bg-white/5 text-slate-500"}`}>{statusLabel(p)}</span>
                          </div>
                          <p className="mt-1 text-sm text-slate-400">{p.desc}</p>
                        </a>
                      ))}
                      {!items.length && <div className={`text-sm ${muted}`}>لا يوجد مشروع.</div>}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        <footer className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          <p className="font-bold tracking-wide text-slate-400">TO.COM.LY © 2026</p>
          <p className="mt-2">المنصة الرئيسية — الروابط القديمة محفوظة، والمشاريع تنتقل تدريجياً.</p>
        </footer>
      </div>
    </main>
  );
}

function LegacyFrame({ slug }: { slug: string }) {
  const project = PROJECTS.find((p) => p.slug === slug);
  return (
    <main className="min-h-screen bg-[#0f172a] px-5 py-10 text-white" dir="rtl">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-bold text-blue-300 hover:underline">← العودة للمركز</a>
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-xs font-bold tracking-widest text-slate-400" dir="ltr">{project?.oldDomain ?? slug}</p>
          <h1 className="mt-2 text-4xl font-black">{project?.nameAr ?? project?.name ?? slug}</h1>
          <p className="mt-3 text-lg text-slate-300">{project?.desc ?? "هذا المشروع لم يُنقل بعد."}</p>
          <p className="mt-4 text-slate-400">ضع الملف الثابت في <code className="rounded bg-black/30 px-2 py-1 text-sm" dir="ltr">app/public/legacy/{slug}/index.html</code></p>
        </div>
      </div>
    </main>
  );
}

function slugForHost(host: string) {
  const h = host.toLowerCase().replace(/:\d+$/, "");
  const exact = PROJECTS.find((p) => p.oldDomain.toLowerCase() === h);
  if (exact) return exact.slug;
  const sub = h.match(/^([a-z0-9-]+)\.to\.com\.ly$/)?.[1];
  if (sub && PROJECTS.some((p) => p.slug === sub)) return sub;
  return null;
}

export default function App() {
  const host = window.location.hostname;
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("app");
  const preview = params.get("preview");
  const hostSlug = slugForHost(host);
  const hostProject = hostSlug ? PROJECTS.find((p) => p.slug === hostSlug) : undefined;
  const redirectTo =
    !requested && !preview && hostProject?.status === "live" && hostProject.kind === "legacy"
      ? `/legacy/${hostProject.slug}/`
      : null;

  useEffect(() => {
    if (redirectTo) window.location.replace(redirectTo);
  }, [redirectTo]);

  const app = requested || (hostSlug === "f" ? "f" : null);

  if (app === "f") {
    return <Suspense fallback={<div className="min-h-screen bg-[#0f172a] p-10 text-center font-bold text-white">جاري التحميل...</div>}><FApp /></Suspense>;
  }
  if (preview) return <LegacyFrame slug={preview} />;
  if (redirectTo) return <div className="min-h-screen bg-[#0f172a] p-10 text-center font-bold text-white">جاري فتح المشروع...</div>;
  if (hostSlug && hostProject?.kind !== "external") return <LegacyFrame slug={hostSlug} />;
  return <Home />;
}
