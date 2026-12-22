import { ExternalLink, Sparkles } from "lucide-react";
import { AFFILIATES } from "../data/affiliate";

type Theme = "blue" | "dark";

export default function AffiliateSection({ theme }: { theme: Theme }) {
  if (!AFFILIATES.length) return null;
  const panel = theme === "dark" ? "bg-white/[0.04] border-white/10" : "bg-slate-800/60 border-slate-700/60";
  return (
    <section className="mt-12">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-blue-400" />
        <h2 className="text-2xl font-black text-white">أدوات نوصي بها</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AFFILIATES.map((o) => (
          <a
            key={o.id}
            href={o.url}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className={`group rounded-3xl border p-5 transition hover:-translate-y-0.5 hover:border-blue-400/40 ${panel}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                {o.badge && <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-200 ring-1 ring-blue-400/20">{o.badge}</span>}
                <h3 className="mt-3 text-lg font-black text-white">{o.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{o.desc}</p>
              </div>
              <ExternalLink className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-blue-300" />
            </div>
            <div className="mt-4 text-xs text-slate-500">رابط عمولة — قد نحصل على مكافأة إن اشتريت منه دون تكلفة إضافية عليك.</div>
          </a>
        ))}
      </div>
    </section>
  );
}
