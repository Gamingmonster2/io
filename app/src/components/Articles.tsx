import { useEffect, type ReactNode } from "react";
import { ArrowRight, BookOpen, Calendar, Clock, Image as ImageIcon } from "lucide-react";
import { ARTICLES, articleBySlug, type Article } from "../data/articles";
import { PROJECTS, projectHref } from "../data/projects";
import { SITE } from "../data/site";
import { isEn, t } from "../data/i18n";
import { MagicCard } from "./magicui/magic-card";
import AffiliateSection from "./AffiliateCard";

type Theme = "blue" | "dark";

export function useMeta(title: string, desc: string, canonical: string) {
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

function articleLang(a: Article) {
  return a.lang ?? "ar";
}

function readingTime(a: Article) {
  return a.lang === "en" ? `${a.minutes} min read` : `${a.minutes} دقائق قراءة`;
}

function ProjectChip({ slug }: { slug: string }) {
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return null;
  return (
    <a href={projectHref(p)} className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-4 py-1.5 text-xs font-bold text-blue-200 ring-1 ring-blue-400/20 hover:bg-blue-500/25">
      {isEn ? p.name : p.nameAr} <span className="font-mono opacity-60" dir="ltr">{p.slug}.to.com.ly</span>
    </a>
  );
}

function ArticleCover({ article }: { article: Article }) {
  if (!article.image) return null;
  return (
    <MagicCard
      className="mt-6 rounded-3xl"
      gradientFrom="#60a5fa"
      gradientTo="#a78bfa"
      gradientColor="#1d4ed8"
      gradientOpacity={0.2}
    >
      <div className="relative overflow-hidden rounded-3xl">
        <img src={article.image} alt={article.title} loading="lazy" className="h-52 w-full object-cover md:h-72" />
        <div className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-white/10 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-white/90">
            <ImageIcon className="h-4 w-4" />
            <span className="line-clamp-1">{article.title}</span>
          </div>
        </div>
      </div>
    </MagicCard>
  );
}

export function ArticlesIndex({ theme }: { theme: Theme }) {
  const projectSlug = new URLSearchParams(window.location.search).get("project");
  const project = projectSlug ? PROJECTS.find((p) => p.slug === projectSlug) : undefined;
  const pool = project ? ARTICLES.filter((a) => a.project === project.slug) : ARTICLES;
  useMeta(
    project ? `مقالات ${project.nameAr} — ${SITE.domain}` : t(`المقالات — ${SITE.domain}`, `Articles — ${SITE.domain}`),
    project
      ? t(`مقالات موقع ${project.nameAr}: شرح ونصائح حول ${project.desc}`, `Articles about ${project.name}: guides and tips.`)
      : t("مقالات عربية تشرح الأدوات والمشاريع: فحص الغذاء، أعطال السيارات، ملفات PDF، الخصوصية، والتطبيقات.", "Articles about the tools and projects: food checks, car diagnostics, PDFs, privacy and apps."),
    `https://${SITE.domain}/articles${project ? `?project=${project.slug}` : ""}`,
  );

  const sortDesc = (arr: Article[]) => [...arr].sort((a, b) => (a.date < b.date ? 1 : -1));
  const primaryLang = isEn ? "en" : "ar";
  const primary = sortDesc(pool.filter((a) => articleLang(a) === primaryLang));
  const secondary = sortDesc(pool.filter((a) => articleLang(a) !== primaryLang));

  const card = (a: Article) => (
    <a key={a.slug} href={`/articles/${a.slug}`} className={`group overflow-hidden rounded-3xl border p-5 transition hover:-translate-y-1 hover:border-blue-400/40 ${panelFor(theme)}`}>
      {a.image && (
        <div className="relative mb-4 h-32 overflow-hidden rounded-2xl">
          <img src={a.image} alt={a.title} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
          <div className="absolute inset-x-0 bottom-0 bg-white/10 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xl line-clamp-1" dir={articleLang(a) === "en" ? "ltr" : "rtl"}>{a.title}</div>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{a.date}</span>
        <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{readingTime(a)}</span>
        {articleLang(a) === "en" && <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 font-bold text-indigo-200 ring-1 ring-indigo-400/30">English</span>}
      </div>
      <h2 className="mt-3 text-lg font-black leading-8 text-white group-hover:text-blue-200" dir={articleLang(a) === "en" ? "ltr" : "rtl"}>{a.title}</h2>
      <p className="mt-2 text-sm leading-7 text-slate-300">{a.desc}</p>
      <div className="mt-4 flex items-center justify-between">
        <ProjectChip slug={a.project} />
        <ArrowRight className="h-5 w-5 rotate-180 text-slate-500 group-hover:text-blue-300" />
      </div>
    </a>
  );

  const groupHeading = (lang: "ar" | "en") =>
    lang === "en" ? "English articles" : t("مقالات بالعربية", "Arabic articles");

  return (
    <div>
      <header className="mb-8 rounded-[2rem] border border-white/10 bg-gradient-to-b from-blue-900/30 to-transparent p-6 md:p-10">
        <p className="mb-2 text-xs font-bold tracking-[0.35em] text-slate-400">ARTICLES</p>
        {project && (
          <a href="/articles" className="mb-3 inline-block text-sm font-bold text-blue-300 hover:underline">{t("→ كل المقالات", "→ All articles")}</a>
        )}
        <h1 className="text-4xl font-black text-white md:text-5xl">
          {project ? t(`مقالات ${project.nameAr}`, `Articles — ${project.name}`) : t("مقالات TO", "TO Articles")}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-8 text-slate-300">
          {project
            ? t(`مقالات مرتبطة بموقع ${project.nameAr} (${project.slug}.to.com.ly): شرح ونصائح تساعدك على استخدامه.`, `Articles linked to ${project.name} (${project.slug}.to.com.ly): guides and tips to help you use it.`)
            : t("مقالات عربية وإنجليزية قصيرة ومفيدة حول مشاريع المنصة وموضوعاتها: غذاء، سيارات، خصوصية، أدوات، وتقنية.", "Short, useful articles in Arabic and English about the projects: food, cars, privacy, tools and technology.")}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-bold text-slate-300 ring-1 ring-white/10">
          <BookOpen className="h-4 w-4" /> {t(`${pool.length} مقالة`, `${pool.length} articles`)}
        </div>
      </header>

      {!pool.length && (
        <div className={`rounded-3xl border p-10 text-center ${panelFor(theme)}`}>
          <p className="text-lg font-bold text-white">{t("لا توجد مقالات لهذا الموقع بعد.", "No articles for this site yet.")}</p>
          <a href="/articles" className="mt-4 inline-block font-bold text-blue-300 hover:underline">{t("كل المقالات", "All articles")}</a>
        </div>
      )}

      {primary.length > 0 && (
        <section className="mb-10">
          <div className="mb-5 flex items-end justify-between border-r-4 border-blue-500 pr-4">
            <h2 className="text-2xl font-black text-white">{groupHeading(primaryLang)}</h2>
            <span className="text-sm text-slate-400">{primary.length} {t("مقالة", "articles")}</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{primary.map(card)}</div>
        </section>
      )}

      {secondary.length > 0 && (
        <section>
          <div className="mb-5 flex items-end justify-between border-r-4 border-indigo-500 pr-4">
            <h2 className="text-2xl font-black text-white">{groupHeading(primaryLang === "en" ? "ar" : "en")}</h2>
            <span className="text-sm text-slate-400">{secondary.length} {t("مقالة", "articles")}</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{secondary.map(card)}</div>
        </section>
      )}

      <AffiliateSection theme={theme} />
    </div>
  );
}

export function ArticlePage({ slug, theme }: { slug: string; theme: Theme }) {
  const article = articleBySlug(slug);
  const project = article ? PROJECTS.find((p) => p.slug === article.project) : undefined;
  useMeta(
    article ? `${article.title} — ${SITE.domain}` : t(`مقالات — ${SITE.domain}`, `Articles — ${SITE.domain}`),
    article?.desc ?? t("مقالات TO", "TO Articles"),
    article ? `https://${SITE.domain}/articles/${article.slug}` : `https://${SITE.domain}/articles`,
  );

  if (!article) {
    return (
      <div className={`rounded-3xl border p-10 text-center ${panelFor(theme)}`}>
        <h1 className="text-2xl font-black text-white">{t("المقال غير موجود", "Article not found")}</h1>
        <a href="/articles" className="mt-4 inline-block font-bold text-blue-300 hover:underline">{t("كل المقالات", "All articles")}</a>
      </div>
    );
  }

  const rtl = articleLang(article) !== "en";

  return (
    <article>
      <a href="/articles" className="text-sm font-bold text-blue-300 hover:underline">{t("→ كل المقالات", "→ All articles")}</a>
      <header className="mt-4 rounded-[2rem] border border-white/10 bg-gradient-to-b from-blue-900/25 to-transparent p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{article.date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{readingTime(article)}</span>
          {articleLang(article) === "en" && <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 font-bold text-indigo-200 ring-1 ring-indigo-400/30">English</span>}
        </div>
        <h1 className="mt-3 text-3xl font-black leading-tight text-white md:text-5xl" dir={rtl ? "rtl" : "ltr"}>{article.title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-8 text-slate-300">{article.desc}</p>
        <div className="mt-5"><ProjectChip slug={article.project} /></div>
      </header>

      <ArticleCover article={article} />

      <div className={`mt-6 rounded-3xl border p-6 md:p-10 ${panelFor(theme)}`} dir={rtl ? "rtl" : "ltr"}>
        {renderBody(article.body)}
      </div>

      {project && (
        <div className={`mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border p-6 md:flex-row md:items-center ${panelFor(theme)}`}>
          <div>
            <div className="text-lg font-black text-white">{t(`افتح ${project.nameAr}`, `Open ${project.name}`)}</div>
            <div className="mt-1 text-sm text-slate-400">{isEn ? project.desc : project.desc}</div>
          </div>
          <a href={projectHref(project)} className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">{t("زيارة المشروع", "Visit project")}</a>
        </div>
      )}

      <AffiliateSection theme={theme} />
    </article>
  );
}
