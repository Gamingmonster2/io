import { useEffect, type ReactNode } from "react";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { ARTICLES, articleBySlug } from "../data/articles";
import { PROJECTS, projectHref } from "../data/projects";
import { SITE } from "../data/site";
import AffiliateSection from "./AffiliateCard";

type Theme = "blue" | "dark";

function useMeta(title: string, desc: string, canonical: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);
  }, [title, desc, canonical]);
}

function inline(text: string): ReactNode[] {
  return text
    .split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) return <a key={i} href={link[2]} className="font-bold text-blue-300 underline decoration-blue-400/40 hover:text-blue-200">{link[1]}</a>;
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (bold) return <strong key={i} className="font-black text-white">{bold[1]}</strong>;
      return part;
    });
}

function renderBody(body: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="my-4 list-disc space-y-2 pr-6 text-sm leading-8 text-slate-300">
        {list.map((li, i) => <li key={i}>{inline(li)}</li>)}
      </ul>,
    );
    list = [];
  };
  body.split("\n").forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) { flush(); return; }
    if (line.startsWith("## ")) {
      flush();
      blocks.push(<h2 key={idx} className="mb-2 mt-8 text-2xl font-black text-white">{line.slice(3)}</h2>);
    } else if (line.startsWith("- ")) {
      list.push(line.slice(2));
    } else if (line.startsWith("> ")) {
      flush();
      blocks.push(<blockquote key={idx} className="my-4 rounded-2xl border-r-4 border-blue-500 bg-white/5 px-5 py-3 text-sm leading-8 text-slate-300">{inline(line.slice(2))}</blockquote>);
    } else {
      flush();
      blocks.push(<p key={idx} className="my-3 text-sm leading-8 text-slate-300">{inline(line)}</p>);
    }
  });
  flush();
  return blocks;
}

function panelFor(theme: Theme) {
  return theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
}

function ProjectChip({ slug }: { slug: string }) {
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return null;
  return (
    <a href={projectHref(p)} className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-4 py-1.5 text-xs font-bold text-blue-200 ring-1 ring-blue-400/20 hover:bg-blue-500/25">
      {p.nameAr} <span className="font-mono opacity-60" dir="ltr">{p.slug}.to.com.ly</span>
    </a>
  );
}

export function ArticlesIndex({ theme }: { theme: Theme }) {
  useMeta(`المقالات — ${SITE.domain}`, "مقالات عربية تشرح الأدوات والمشاريع: فحص الغذاء، أعطال السيارات، ملفات PDF، الخصوصية، والتطبيقات.", `https://${SITE.domain}/articles`);
  const sorted = [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div>
      <header className="mb-8 rounded-[2rem] border border-white/10 bg-gradient-to-b from-blue-900/30 to-transparent p-6 md:p-10">
        <p className="mb-2 text-xs font-bold tracking-[0.35em] text-slate-400">ARTICLES</p>
        <h1 className="text-4xl font-black text-white md:text-5xl">مقالات TO</h1>
        <p className="mt-3 max-w-2xl text-base leading-8 text-slate-300">
          شروحات عربية قصيرة ومفيدة حول مشاريع المنصة وموضوعاتها: غذاء، سيارات، خصوصية، أدوات، وتقنية.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-bold text-slate-300 ring-1 ring-white/10">
          <BookOpen className="h-4 w-4" /> {ARTICLES.length} مقالة
        </div>
      </header>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((a) => (
          <a key={a.slug} href={`/articles/${a.slug}`} className={`group rounded-3xl border p-5 transition hover:-translate-y-1 hover:border-blue-400/40 ${panelFor(theme)}`}>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{a.date}</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{a.minutes} د</span>
            </div>
            <h2 className="mt-3 text-lg font-black leading-8 text-white group-hover:text-blue-200">{a.title}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-300">{a.desc}</p>
            <div className="mt-4 flex items-center justify-between">
              <ProjectChip slug={a.project} />
              <ArrowRight className="h-5 w-5 rotate-180 text-slate-500 group-hover:text-blue-300" />
            </div>
          </a>
        ))}
      </div>
      <AffiliateSection theme={theme} />
    </div>
  );
}

export function ArticlePage({ slug, theme }: { slug: string; theme: Theme }) {
  const article = articleBySlug(slug);
  const project = article ? PROJECTS.find((p) => p.slug === article.project) : undefined;
  useMeta(
    article ? `${article.title} — ${SITE.domain}` : `مقالات — ${SITE.domain}`,
    article?.desc ?? "مقالات TO",
    article ? `https://${SITE.domain}/articles/${article.slug}` : `https://${SITE.domain}/articles`,
  );

  if (!article) {
    return (
      <div className={`rounded-3xl border p-10 text-center ${panelFor(theme)}`}>
        <h1 className="text-2xl font-black text-white">المقال غير موجود</h1>
        <a href="/articles" className="mt-4 inline-block font-bold text-blue-300 hover:underline">كل المقالات</a>
      </div>
    );
  }

  return (
    <article>
      <a href="/articles" className="text-sm font-bold text-blue-300 hover:underline">→ كل المقالات</a>
      <header className="mt-4 rounded-[2rem] border border-white/10 bg-gradient-to-b from-blue-900/25 to-transparent p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{article.date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{article.minutes} دقائق قراءة</span>
        </div>
        <h1 className="mt-3 text-3xl font-black leading-tight text-white md:text-5xl">{article.title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">{article.desc}</p>
        <div className="mt-5"><ProjectChip slug={article.project} /></div>
      </header>

      <div className={`mt-6 rounded-3xl border p-6 md:p-10 ${panelFor(theme)}`}>{renderBody(article.body)}</div>

      {project && (
        <div className={`mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border p-6 md:flex-row md:items-center ${panelFor(theme)}`}>
          <div>
            <div className="text-lg font-black text-white">افتح {project.nameAr}</div>
            <div className="mt-1 text-sm text-slate-400">{project.desc}</div>
          </div>
          <a href={projectHref(project)} className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">زيارة المشروع</a>
        </div>
      )}

      <AffiliateSection theme={theme} />
    </article>
  );
}
