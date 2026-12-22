import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Search, ExternalLink, ArrowUpRight, Moon, Sun, LayoutGrid, Languages, FolderKanban, Mail, MessageCircle, Instagram, Send, ShieldCheck, Wrench, BookOpen } from "lucide-react";
import {
  PROJECTS, CATEGORIES, LETTERS, AR_LETTERS, DESC_EN,
  projectHref, projectsByCategory, projectsByLetter, searchProjects, type Project, type Category
} from "./data/projects";
import { SITE } from "./data/site";
import { ARTICLES } from "./data/articles";
import { isEn, t, switchLang } from "./data/i18n";
import AffiliateSection from "./components/AffiliateCard";
import { ArticlePage, ArticlesIndex } from "./components/Articles";

const FApp = lazy(() => import("./apps/f"));

type View = "categories" | "en" | "ar";
type Theme = "blue" | "dark";
type Page = "home" | "about" | "contact" | "privacy" | "disclaimer";

function pageFromUrl(): Page {
  const p = new URLSearchParams(window.location.search).get("page");
  if (p === "about" || p === "contact" || p === "privacy" || p === "disclaimer") return p;
  return "home";
}

function statusLabel(p: Project) {
  if (p.kind === "external") return t("رابط", "Link");
  if (p.status === "live" && p.kind === "legacy") return t("منقول", "Migrated");
  if (p.status === "live") return t("متاح", "Live");
  return t("قريباً", "Soon");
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
  const articles = ARTICLES.filter((a) => a.project === project.slug);
  const inner = (
    <>
      <Preview p={project} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-white">{project.nameAr}</h3>
            <span className="text-sm text-slate-400">{project.name}</span>
          </div>
          <p className="mt-2 text-sm leading-7 text-slate-300">{isEn ? (DESC_EN[project.slug] ?? project.desc) : project.desc}</p>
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
        <span className="text-xs text-slate-500">{(() => { const c = CATEGORIES.find((x) => x.id === project.category); return isEn ? c?.nameEn : c?.name; })()}</span>
      </div>
    </>
  );

  const cls = "group block rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.07]";
  const card = disabled ? <div className={cls + " opacity-75"}>{inner}</div> : <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={cls}>{inner}</a>;
  if (!articles.length) return card;
  return (
    <div>
      {card}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-bold text-blue-300 ring-1 ring-blue-400/20">
          <BookOpen className="h-3 w-3" /> {t("مقالات", "Articles")}
        </span>
        {articles.map((a) => (
          <a key={a.slug} href={`/articles/${a.slug}`} dir={(a.lang ?? "ar") === "en" ? "ltr" : "rtl"}
            className="max-w-full truncate rounded-full bg-white/5 px-3 py-1 text-[11px] font-bold text-slate-300 ring-1 ring-white/10 hover:bg-blue-500/20 hover:text-blue-200"
            title={a.title}>
            {(a.lang ?? "ar") === "en" ? "EN" : "AR"} · {a.title}
          </a>
        ))}
      </div>
    </div>
  );
}

function Nav({ theme, setTheme, page }: { theme: Theme; setTheme: (t: Theme) => void; page: Page }) {
  const link = (p: Page, label: string) => (
    <a href={p === "home" ? "/" : `/?page=${p}`} className={`rounded-xl px-3 py-2 text-sm font-bold ${page === p ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-white/5"}`}>{label}</a>
  );
  return (
    <nav className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <a href="/" className="ml-2 text-lg font-black tracking-wide text-white">TO<span className="text-blue-400">.COM.LY</span></a>
        {link("home", t("المشاريع", "Projects"))}
        {link("about", t("عن المنصة", "About"))}
        {link("contact", t("تواصل / دعم", "Contact / Support"))}
        <a href="/articles" className="rounded-xl px-3 py-2 text-sm font-bold text-slate-300 hover:bg-white/5">{t("مقالات", "Articles")}</a>      </div>
      <div className="flex gap-2">
        <button onClick={() => switchLang(isEn ? "ar" : "en")} className="rounded-xl bg-white/5 px-3 py-2 text-sm font-bold text-slate-300 hover:bg-white/10" aria-label="تبديل اللغة">{isEn ? "عربي" : "EN"}</button>
        <button onClick={() => setTheme("blue")} className={`rounded-xl px-3 py-2 text-sm font-bold ${theme === "blue" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`} aria-label="الوضع الأزرق"><Sun className="h-4 w-4" /></button>
        <button onClick={() => setTheme("dark")} className={`rounded-xl px-3 py-2 text-sm font-bold ${theme === "dark" ? "bg-white text-black" : "bg-white/5 text-slate-300"}`} aria-label="الوضع الداكن"><Moon className="h-4 w-4" /></button>
      </div>
    </nav>
  );
}

function AboutPage({ theme }: { theme: Theme }) {
  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-8 ${panel}`}>
        <p className="text-xs font-bold tracking-[0.3em] text-blue-300">ABOUT</p>
        <h1 className="mt-3 text-4xl font-black text-white">عن منصة TO</h1>
        <p className="mt-4 max-w-3xl text-base leading-9 text-slate-300">
          <strong className="text-white">TO.COM.LY</strong> منصة عربية تجمع مشاريع وأدوات ويب في مكان واحد — من الأدوات اليومية والخرائط إلى المحتوى الإسلامي والتصميم والتطوير. الفكرة بسيطة: بدلاً من مواقع متفرقة تنتهي صلاحيتها، نجمعها تحت منصة واحدة سهلة الوصول.
        </p>
      </section>
      <div className="grid gap-5 md:grid-cols-3">
        <div className={`rounded-3xl border p-6 ${panel}`}>
          <ShieldCheck className="h-8 w-8 text-blue-400" />
          <h2 className="mt-4 text-xl font-black text-white">واضحة ومباشرة</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">كل مشروع له وصف واضح ورابط مباشر. لا إعلانات مزعجة ولا تتبع مبالغ فيه.</p>
        </div>
        <div className={`rounded-3xl border p-6 ${panel}`}>
          <LayoutGrid className="h-8 w-8 text-blue-400" />
          <h2 className="mt-4 text-xl font-black text-white">متنوعة</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">دين، أدوات، خرائط، تصميم، تطوير، ألعاب، أعمال — مشاريع مستقلة تحت سقف واحد.</p>
        </div>
        <div className={`rounded-3xl border p-6 ${panel}`}>
          <Wrench className="h-8 w-8 text-blue-400" />
          <h2 className="mt-4 text-xl font-black text-white">قابلة للتطوير</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">نطوّر المشاريع خطوة بخطوة ونضيف مقالات وشروحات. لديك اقتراح أو مشكلة؟ تواصل معنا.</p>
        </div>
      </div>
      <section className={`rounded-3xl border p-8 ${panel}`}>
        <h2 className="text-2xl font-black text-white">ملاحظة مهمة</h2>
        <p className="mt-3 text-sm leading-8 text-slate-300">بعض المشاريع منقولة من نطاقاتها القديمة وتعمل كما هي (نسخة محفوظة)، وبعضها مبني من جديد. الهدف هو الحفاظ على الوصول إليها وتطويرها تدريجياً.</p>
      </section>
    </div>
  );
}

function ContactPage({ theme }: { theme: Theme }) {
  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  const card = `flex items-center gap-4 rounded-2xl border p-5 transition hover:border-blue-400/40 hover:bg-white/[0.06] ${panel}`;
  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-8 ${panel}`}>
        <p className="text-xs font-bold tracking-[0.3em] text-blue-300">CONTACT & SUPPORT</p>
        <h1 className="mt-3 text-4xl font-black text-white">تواصل ودعم فني</h1>
        <p className="mt-4 max-w-3xl text-base leading-9 text-slate-300">
          واجهتك مشكلة في أحد المواقع أو لديك طلب تعديل/تطوير؟ تواصل معنا مباشرة. الأدوات المجانية متاحة للجميع، والدعم المخصص أو التعديلات الخاصة تُناقش حسب الطلب.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        <a className={card} href={SITE.telegram} target="_blank" rel="noreferrer">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300"><Send className="h-6 w-6" /></div>
          <div><div className="font-bold text-white">تيليجرام</div><div className="text-sm text-slate-400">أسرع وسيلة للدعم الفني</div></div>
        </a>
        <a className={card} href={SITE.instagram} target="_blank" rel="noreferrer">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-300"><Instagram className="h-6 w-6" /></div>
          <div><div className="font-bold text-white">إنستقرام</div><div className="text-sm text-slate-400">متابعة وتواصل عام</div></div>
        </a>
        <a className={card} href={SITE.email}>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300"><Mail className="h-6 w-6" /></div>
          <div><div className="font-bold text-white">البريد الإلكتروني</div><div className="text-sm text-slate-400">للطلبات الرسمية والتفصيلية</div></div>
        </a>
      </div>
      <section className={`rounded-3xl border p-8 ${panel}`}>
        <h2 className="text-2xl font-black text-white">عند الإبلاغ عن مشكلة، أرسل:</h2>
        <ul className="mt-4 space-y-2 text-sm leading-8 text-slate-300">
          <li>• رابط الصفحة التي فيها المشكلة (مثال: <span dir="ltr" className="font-mono text-slate-400">f.to.com.ly</span>).</li>
          <li>• ماذا كنت تحاول أن تفعل؟ وماذا حدث بدلًا من ذلك؟</li>
          <li>• لقطة شاشة ورسالة الخطأ إن وجدت.</li>
          <li>• نوع الجهاز والمتصفح (جوال/كمبيوتر، Chrome/Safari...).</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SITE.telegram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"><MessageCircle className="h-4 w-4" />افتح محادثة دعم</a>
          <a href="/?app=f" className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 ring-1 ring-white/10 hover:bg-white/10">جرّب فاحص الغذاء (F)</a>
        </div>
      </section>
    </div>
  );
}

function PrivacyPage({ theme }: { theme: Theme }) {
  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  const h2 = "mt-8 text-2xl font-black text-white first:mt-0";
  const p = "mt-3 text-sm leading-8 text-slate-300";
  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-8 ${panel}`}>
        <p className="text-xs font-bold tracking-[0.3em] text-blue-300">PRIVACY</p>
        <h1 className="mt-3 text-4xl font-black text-white">سياسة الخصوصية</h1>
        <p className="mt-2 text-sm text-slate-400">آخر تحديث: 22 ديسمبر 2026</p>

        <h2 className={h2}>من نحن</h2>
        <p className={p}>
          TO.COM.LY منصة تجمع مشاريع وأدوات ويب عربية. هذه السياسة تشرح أي بيانات تخصك قد تمر عبر المنصة وماذا نفعل بها. تواصلنا عبر تيليجرام أو البريد المذكور في صفحة التواصل.
        </p>

        <h2 className={h2}>ما نجمعه</h2>
        <p className={p}>
          لا نطلب حسابات، ولا كلمات مرور، ولا بيانات شخصية للتسجيل — لا يوجد تسجيل أصلاً.
          التفضيلات التي تختارها (مثل الوضع الليلي) تُخزّن محلياً في متصفحك فقط (localStorage) ويمكنك مسحها في أي وقت من إعدادات المتصفح.
          بعض المشاريع القديمة (النسخ المحفوظة) قد تحفظ بياناتها محلياً أيضاً في متصفحك بحسب تصميمها الأصلي؛ ولا تُرسَل إلى خادمنا.
        </p>

        <h2 className={h2}>سجلات الخادم والاستضافة</h2>
        <p className={p}>
          المنصة مستضافة على Cloudflare، وقد يسجّل مزود الاستضافة معلومات تقنية قانونية (عنوان IP، نوع المتصفح، وقت الطلب) لأغراض الأمان ومقاومة الهجمات والخدمة فقط.
          إن فعّلنا تحليلات الزيارات فستكون مجهولة دون ملفات تعريف شخصية ودون تتبع عبر المواقع الأخرى.
        </p>

        <h2 className={h2}>الكوكيز</h2>
        <p className={p}>
          المنصة نفسها لا تستخدم كوكيز تتبع إعلانية. قد تستخدم مشاريع خارجية مفتوحة من روابطنا (مثل خدمات بلوجر القديمة) كوكيز خاصة بها بحسب سياساتها.
        </p>

        <h2 className={h2}>روابط خارجية</h2>
        <p className={p}>
          بعض البطاقات تفتح مواقع أخرى (مثل نطاقات المشاريع القديمة أو خدمات تابعة لجهات أخرى). لا نتحكم بمحتواها أو بياناتها، وسياسة كل موقع تحكم ما يحدث فيه.
        </p>

        <h2 className={h2}>الإعلانات مستقبلاً</h2>
        <p className={p}>
          إن أضفنا إعلانات (مثل Google AdSense) أو روابط عمولة، سنحدّث هذه السياسة قبل التشغيل، وقد تستخدم شبكات الإعلان كوكيز لعرض إعلانات ملائمة — ويُطلب موافقتك حيث يفرض القانون ذلك.
        </p>

        <h2 className={h2}>حقوقك</h2>
        <p className={p}>
          بما أننا لا نجمع حسابات ولا بيانات شخصية مخزنة عنك، فلا يوجد غالباً ما نُصحّحه أو نحذفه. إن كنت تعتقد أن بياناتك موجودة لدينا، راسلنا وسنبحث ونستجيب.
        </p>

        <h2 className={h2}>تغييرات السياسة</h2>
        <p className={p}>
          قد نحدّث هذه الصفحة عند إضافة ميزات جديدة، وآخر تحديث يظهر أعلى الصفحة دائماً.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/?page=contact" className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"><Mail className="h-4 w-4" />تواصل معنا</a>
          <a href="/?page=disclaimer" className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 ring-1 ring-white/10 hover:bg-white/10">إخلاء مسؤولية</a>
          <a href="/" className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 ring-1 ring-white/10 hover:bg-white/10">العودة للمشاريع</a>
        </div>
      </section>
    </div>
  );
}

function DisclaimerPage({ theme }: { theme: Theme }) {
  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  const h2 = "mt-8 text-2xl font-black text-white first:mt-0";
  const p = "mt-3 text-sm leading-8 text-slate-300";
  return (
    <div className="space-y-6">
      <section className={`rounded-3xl border p-8 ${panel}`}>
        <p className="text-xs font-bold tracking-[0.3em] text-blue-300">DISCLAIMER</p>
        <h1 className="mt-3 text-4xl font-black text-white">إخلاء مسؤولية</h1>
        <p className="mt-2 text-sm text-slate-400">آخر تحديث: 22 ديسمبر 2026</p>

        <h2 className={h2}>عام</h2>
        <p className={p}>
          محتوى منصة TO.COM.LY (المقالات والشروحات والأدوات) يُقدَّم لأغراض المعرفة والتعليم فقط، ولا يُعدّ استشارة طبية أو فنية أو مالية أو قانونية. يبقى استخدامك للمحتوى والأدوات على مسؤوليتك، ويجب التحقق من أي معلومة حرجة من مصدر مختص قبل اتخاذ قرار.
        </p>

        <h2 className={h2}>دقة المحتوى</h2>
        <p className={p}>
          نبذل جهدها لتوثيق المعلومة وتحديثها، لكننا لا نضمن خلوّ المحتوى من الأخطاء أو أنه محدَّث في كل لحظة. بعض المشاريع منقولة من نطاقاتها القديمة كما هي (نسخ محفوظة)، وقد لا تعكس آخر التغييرات في الأنظمة الخارجية (مثل أكواد الأعطال أو اللوائح الغذائية).
        </p>

        <h2 className={h2}>الروابط الخارجية وبرامج العمولة</h2>
        <p className={p}>
          قد تتضمن المنصة روابط لمواقع خارجية وروابط عمولة (Affiliate). الروابط الخارجية لا تُدار منّا وتخضع لسياسات أصحابها، وأي تعامل أو شراء يتم بينك وبينهم مباشرة. روابط العمولة قد تُ Earn عمولة لنا دون أي تكلفة إضافية عليك، ولا تؤثر على تقييمنا الموضوعي لأي أداة أو خدمة.
        </p>

        <h2 className={h2}>الإعلانات</h2>
        <p className={p}>
          عند تفعيل شبكات إعلانية (مثل Google AdSense) لاحقاً، الإعلانات المعروضة محتوى خارجي لا يعبّر عن رأي المنصة، ومسؤولية التعامل معها موجّهة لصاحب الإعلان. لا تُعرض إعلانات داخل الأدوات الحسّسة (مثل فاحص الغذاء) حفاظاً على وضوح النتائج.
        </p>

        <h2 className={h2}>الحدود القانونية</h2>
        <p className={p}>
          لا تتحمّل المنصة أي مسؤولية عن أضرار مباشرة أو غير مباشرة ناتجة عن الاعتماد على محتواها أو استخدام أدواتها أو فتح مواقع خارجية من روابطها. بعض الدول تُلزم بإفصاح محدد عن العلاقات التجارية؛ إن كان قانونك يطلب ذلك، فالإفصاح أعلاه يُعدّ جزءاً منه.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/?page=privacy" className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"><ShieldCheck className="h-4 w-4" />سياسة الخصوصية</a>
          <a href="/?page=contact" className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 ring-1 ring-white/10 hover:bg-white/10">تواصل معنا</a>
        </div>
      </section>
    </div>
  );
}

function Home({ theme }: { theme: Theme }) {
  const [q, setQ] = useState("");
  const [view, setView] = useState<View>("categories");
  const [cat, setCat] = useState<Category | "all">("all");

  const results = useMemo(() => searchProjects(q), [q]);
  const liveCount = PROJECTS.filter((p) => p.status === "live").length;

  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  const muted = theme === "dark" ? "text-neutral-400" : "text-slate-400";
  const shownCategories = CATEGORIES.filter((c) => cat === "all" || c.id === cat);

  return (
    <>
      <header className="mb-10 rounded-[2rem] border border-white/10 bg-gradient-to-b from-blue-900/30 to-transparent p-6 md:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className={`mb-3 text-xs font-bold tracking-[0.35em] ${muted}`}>TO.COM.LY PLATFORM</p>
            <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">{t("منصة TO", "TO Platform")}</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              {t(
                "منصة تجمع مشاريعك وأدواتك في مكان واحد. ابحث بالاسم، النطاق، الحرف، أو التصنيف — وافتح المشروع مباشرة.",
                "Your projects and tools in one place. Search by name, domain, letter or category, then open the project directly.",
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-blue-500/15 px-4 py-2 font-bold text-blue-200 ring-1 ring-blue-400/20">{liveCount} {t("مباشر", "live")}</span>
              <span className="rounded-full bg-white/5 px-4 py-2 font-bold text-slate-300 ring-1 ring-white/10">{PROJECTS.length} {t("مشروع", "projects")}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("ابحث: اسم المشروع، النطاق، الحرف، أو التصنيف...", "Search: project, domain, letter or category...")}
              className={`h-14 w-full rounded-2xl border pr-12 pl-4 text-base text-white outline-none placeholder:text-slate-500 focus:border-blue-400 ${panel}`}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setView("categories")} className={`rounded-2xl px-4 py-3 text-sm font-bold ${view === "categories" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><FolderKanban className="ml-1 inline h-4 w-4" />{t("تصنيفات", "Categories")}</button>
            <button onClick={() => setView("ar")} className={`rounded-2xl px-4 py-3 text-sm font-bold ${view === "ar" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><Languages className="ml-1 inline h-4 w-4" />{t("أ-ي", "AR")}</button>
            <button onClick={() => setView("en")} className={`rounded-2xl px-4 py-3 text-sm font-bold ${view === "en" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}><LayoutGrid className="ml-1 inline h-4 w-4" />A-Z</button>
          </div>
        </div>
      </header>

      {q.trim() ? (
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-black text-white">{t("نتائج البحث", "Search results")}</h2>
            <span className={muted}>{results.length} {t("نتيجة", "results")}</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {results.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
          {!results.length && <div className={`rounded-2xl border p-8 text-center text-lg ${panel} ${muted}`}>{t("لا توجد نتيجة مطابقة.", "No matching results.")}</div>}
        </section>
      ) : view === "categories" ? (
        <>
          <div className="mb-8 flex flex-wrap gap-2">
            <button onClick={() => setCat("all")} className={`rounded-full px-4 py-2 text-sm font-bold ${cat === "all" ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}>{t("الكل", "All")}</button>
            {CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => setCat(c.id)} className={`rounded-full px-4 py-2 text-sm font-bold ${cat === c.id ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}>
                {isEn ? c.nameEn : c.name} <span className="opacity-60">{projectsByCategory(c.id).length}</span>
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
                      <h2 className="text-3xl font-black text-white">{isEn ? c.nameEn : c.name}</h2>
                      <p className={`mt-1 text-sm ${muted}`}>{isEn ? c.hintEn : c.hint}</p>
                    </div>
                    <span className={`text-sm ${muted}`}>{items.length} {t("مشروع", "projects")}</span>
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
          <p className={`text-sm ${muted}`}>{t("ترتيب أبجدي عربي حسب التصنيف. للمشاريع ذات الأسماء اللاتينية استخدم تبويب A-Z.", "Arabic alphabetical order by category. For Latin names use the A-Z tab.")}</p>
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
                    <div><div className="font-bold text-white">{t(`حرف ${letter}`, `Letter ${letter}`)}</div><div className={`text-xs ${muted}`}>{items.length || 0} {t("مشروع", "projects")}</div></div>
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
                    {!items.length && <div className={`text-sm ${muted}`}>{t("لا توجد مشاريع.", "No projects.")}</div>}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {!q.trim() && (() => {
        const primaryLang = isEn ? "en" : "ar";
        const pool = ARTICLES.filter((a) => (a.lang ?? "ar") === primaryLang);
        const latest = [...(pool.length ? pool : ARTICLES)].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
        return (
          <section className="mt-16">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-r-4 border-blue-500 pr-4">
              <div>
                <h2 className="text-3xl font-black text-white">{t("أحدث المقالات", "Latest articles")}</h2>
                <p className={`mt-1 text-sm ${muted}`}>{t("مقالات تشرح مشاريع المنصة وموضوعاتها.", "Articles explaining the platform projects and their topics.")}</p>
              </div>
              <a href="/articles" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-500">{t("كل المقالات", "All articles")}</a>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {latest.map((a) => (
                <a key={a.slug} href={`/articles/${a.slug}`} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:border-blue-400/40">
                  {a.image && (
                    <div className="relative h-36 overflow-hidden">
                      <img src={a.image} alt={a.title} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                      <div className="absolute inset-x-0 bottom-0 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur-xl line-clamp-1" dir={(a.lang ?? "ar") === "en" ? "ltr" : "rtl"}>{a.title}</div>
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{a.date}</span>
                      <span>{a.minutes} {t("دقيقة", "min")}</span>
                      {(a.lang ?? "ar") === "en" && <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 font-bold text-indigo-200">English</span>}
                    </div>
                    <h3 className="mt-2 font-black leading-7 text-white group-hover:text-blue-200" dir={(a.lang ?? "ar") === "en" ? "ltr" : "rtl"}>{a.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-400">{a.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        );
      })()}
    </>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-slate-500">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-center md:text-right">
          <p className="font-bold tracking-wide text-slate-400">TO.COM.LY © 2026</p>
          <p className="mt-1">{t("منصة مشاريع عربية — أدوات، معرفة، ومشاريع مفتوحة الوصول.", "An Arabic projects platform — tools, knowledge, and openly accessible projects.")}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="/?page=about" className="hover:text-white">{t("عن المنصة", "About")}</a>
          <a href="/articles" className="hover:text-white">{t("مقالات", "Articles")}</a>
          <a href="/?page=contact" className="hover:text-white">{t("تواصل / دعم", "Contact / Support")}</a>
          <a href="/?page=privacy" className="hover:text-white">{t("الخصوصية", "Privacy")}</a>
          <a href="/?page=disclaimer" className="hover:text-white">{t("إخلاء مسؤولية", "Disclaimer")}</a>
          <a href={SITE.telegram} target="_blank" rel="noreferrer" className="hover:text-white">{t("تيليجرام", "Telegram")}</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-white">{t("إنستقرام", "Instagram")}</a>
          <a href="/sitemap.xml" className="hover:text-white" dir="ltr">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

function LegacyFrame({ slug }: { slug: string }) {
  const project = PROJECTS.find((p) => p.slug === slug);
  return (
    <main className="min-h-screen bg-[#0f172a] px-5 py-10 text-white" dir="rtl">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-bold text-blue-300 hover:underline">→ العودة للرئيسية</a>
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-xs font-bold tracking-widest text-slate-400" dir="ltr">{project?.oldDomain ?? slug}</p>
          <h1 className="mt-2 text-4xl font-black">{project?.nameAr ?? project?.name ?? slug}</h1>
          <p className="mt-3 text-lg text-slate-300">{project?.desc ?? "هذا المشروع قيد النقل."}</p>
          <p className="mt-4 text-slate-400">ضع النسخة الثابتة في <code className="rounded bg-black/30 px-2 py-1 text-sm" dir="ltr">app/public/legacy/{slug}/index.html</code></p>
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
  const page = pageFromUrl();
  const pathname = window.location.pathname.replace(/\/+$/, "");
  const articleMatch = pathname.match(/^\/articles\/([a-z0-9-]+)$/);
  const articleSlug = articleMatch ? articleMatch[1] : null;
  const articlesIndex = pathname === "/articles";
  const hostSlug = slugForHost(host);
  const hostProject = hostSlug ? PROJECTS.find((p) => p.slug === hostSlug) : undefined;
  const redirectTo =
    !requested && !preview && page === "home" && hostProject?.status === "live" && hostProject.kind === "legacy"
      ? `/legacy/${hostProject.slug}/`
      : null;

  useEffect(() => {
    if (redirectTo) window.location.replace(redirectTo);
    // SEO titles per page
    const titles: Record<Page, string> = isEn
      ? { home: `${SITE.domain} — Arabic projects and tools`, about: `About — ${SITE.domain}`, contact: `Contact & Support — ${SITE.domain}`, privacy: `Privacy Policy — ${SITE.domain}`, disclaimer: `Disclaimer — ${SITE.domain}` }
      : { home: `${SITE.domain} — منصة مشاريع وأدوات عربية`, about: `عن المنصة — ${SITE.domain}`, contact: `تواصل ودعم — ${SITE.domain}`, privacy: `سياسة الخصوصية — ${SITE.domain}`, disclaimer: `إخلاء مسؤولية — ${SITE.domain}` };
    if (!requested && !preview && !redirectTo && !articleSlug && !articlesIndex) document.title = titles[page];
  }, [redirectTo, page, requested, preview, articleSlug, articlesIndex]);

  // Cloudflare Web Analytics: يعمل فقط عند وضع التوكن في src/data/site.ts
  useEffect(() => {
    if (!SITE.cfAnalyticsToken || requested || preview || redirectTo) return;
    const s = document.createElement("script");
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.defer = true;
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: SITE.cfAnalyticsToken }));
    document.head.appendChild(s);
  }, [requested, preview, redirectTo]);

  useEffect(() => {
    document.documentElement.lang = isEn ? "en" : "ar";
    document.documentElement.dir = isEn ? "ltr" : "rtl";
  }, []);

  const [theme, setTheme] = useState<Theme>("blue");
  const app = requested || (hostSlug === "f" ? "f" : null);

  if (app === "f") {
    return <Suspense fallback={<div className="min-h-screen bg-[#0f172a] p-10 text-center font-bold text-white">جارٍ تحميل التطبيق...</div>}><FApp /></Suspense>;
  }
  if (preview) return <LegacyFrame slug={preview} />;
  if (redirectTo) return <div className="min-h-screen bg-[#0f172a] p-10 text-center font-bold text-white">جارٍ فتح المشروع...</div>;
  if (hostSlug && hostProject?.kind !== "external") return <LegacyFrame slug={hostSlug} />;

  const rootCls = theme === "dark" ? "bg-black text-white" : "bg-[#0f172a] text-slate-100";
  const pageContent = articleSlug ? (
    <ArticlePage slug={articleSlug} theme={theme} />
  ) : articlesIndex ? (
    <ArticlesIndex theme={theme} />
  ) : page === "about" ? (
    <AboutPage theme={theme} />
  ) : page === "contact" ? (
    <ContactPage theme={theme} />
  ) : page === "privacy" ? (
    <PrivacyPage theme={theme} />
  ) : page === "disclaimer" ? (
    <DisclaimerPage theme={theme} />
  ) : (
    <><Home theme={theme} /><AffiliateSection theme={theme} /></>
  );
  return (
    <main className={`min-h-screen ${rootCls}`} dir={isEn ? "ltr" : "rtl"}>
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">
        <Nav theme={theme} setTheme={setTheme} page={page} />
        {isEn && !articleSlug && !articlesIndex && page !== "home" && (
          <div className="mb-6 rounded-2xl border border-amber-400/20 bg-amber-500/10 px-5 py-4 text-sm font-bold text-amber-200">
            This page is available in Arabic for now.
          </div>
        )}
        {pageContent}
        <Footer />
      </div>
    </main>
  );
}
