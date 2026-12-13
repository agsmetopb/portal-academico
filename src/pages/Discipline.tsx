import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, ChevronDown, Download, FileText, FolderOpen, GraduationCap, Users, type LucideIcon } from "lucide-react";
import Brand from "@/components/Brand";
import { disciplines, type ResourceKind } from "@/data/disciplines";
import { isExternal, matches, resolveUrl } from "@/lib/links";

const tabs: { id: ResourceKind; label: string; icon: LucideIcon }[] = [
  { id: "slides", label: "Slides", icon: BookOpen },
  { id: "materiais", label: "Materiais de aula", icon: FolderOpen },
  { id: "provas", label: "Provas anteriores", icon: FileText },
];

const selectClass = "w-full appearance-none rounded-xl bg-[#f6f7fa] px-3 py-3 text-sm font-bold outline-none";

export default function Discipline({ slug }: { slug: string }) {
  const d = disciplines.find(item => item.slug === slug);
  const [tab, setTab] = useState<ResourceKind>("slides");
  const [level, setLevel] = useState(d?.levels[0] ?? "");
  const [turma, setTurma] = useState(d?.turmas[0] ?? "");

  useEffect(() => {
    document.title = d ? `${d.name} — Portal Acadêmico` : "Disciplina não encontrada";
  }, [d]);

  // Materiais que valem para o ano/período e a turma escolhidos.
  const visible = useMemo(() => {
    if (!d) return { slides: [], materiais: [], provas: [] };
    return {
      slides: d.resources.slides.filter(r => matches(r, level, turma)),
      materiais: d.resources.materiais.filter(r => matches(r, level, turma)),
      provas: d.resources.provas.filter(r => matches(r, level, turma)),
    };
  }, [d, level, turma]);

  if (!d) {
    return (
      <div className="site-container py-20">
        <Link href="/" className="font-bold text-[#1d4ed8]">← Voltar ao início</Link>
        <h1 className="mt-8 text-3xl font-bold">Disciplina não encontrada</h1>
      </div>
    );
  }

  const list = visible[tab];
  const total = visible.slides.length + visible.materiais.length + visible.provas.length;
  const hasPending = list.some(r => !r.url);

  return (
    <div className="min-h-screen bg-[#fbfaf6]">
      <header className="border-b border-[#e7e5df] bg-[#fbfaf6]">
        <div className="site-container flex h-[76px] items-center justify-between">
          <Brand showSubtitle={false} />
          <Link href="/" className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#1d4ed8]">
            <ArrowLeft className="h-4 w-4" /> Todas as disciplinas
          </Link>
        </div>
      </header>

      <main className="site-container py-10 md:py-16">
        <div className="eyebrow flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#f3c969]" /> {d.eyebrow} <span className="text-slate-300">/</span> {d.code}
        </div>

        <div className="mt-5 grid gap-8 md:grid-cols-[1fr_310px] md:items-end">
          <div>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-.04em] text-[#172033] md:text-6xl">{d.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{d.summary}</p>
          </div>

          <div className="rounded-2xl border border-[#dfe3eb] bg-white p-5 shadow-[6px_6px_0_#edf0f5]">
            <span className="eyebrow">Organização acadêmica</span>
            <div className="mt-4 grid gap-3">
              <label className="relative block">
                <span className="mb-1 block text-xs font-bold text-slate-500">{d.course === "Técnico" ? "Ano letivo" : "Período letivo"}</span>
                <select value={level} onChange={e => setLevel(e.target.value)} className={selectClass}>
                  {d.levels.map(x => <option key={x}>{x}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-9 h-4 w-4 text-slate-400" />
              </label>
              {d.turmas.length > 0 && (
                <label className="relative block">
                  <span className="mb-1 block text-xs font-bold text-slate-500">Turma</span>
                  <select value={turma} onChange={e => setTurma(e.target.value)} className={selectClass}>
                    {d.turmas.map(x => <option key={x}>{x}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-9 h-4 w-4 text-slate-400" />
                </label>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 border-b border-[#dfe3eb]">
          <div className="flex gap-6 overflow-x-auto" role="tablist">
            {tabs.map(t => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`flex shrink-0 items-center gap-2 border-b-2 px-1 pb-4 text-sm font-bold transition ${active ? "border-[#1d4ed8] text-[#1d4ed8]" : "border-transparent text-slate-500 hover:text-[#172033]"}`}
                >
                  <Icon className="h-4 w-4" />{t.label}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">{visible[t.id].length}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-12 py-9 md:grid-cols-[1fr_290px]">
          <section>
            <div className="mb-5 flex items-end justify-between">
              <div>
                <div className="eyebrow">{level}{turma && ` · ${turma}`}</div>
                <h2 className="mt-2 text-2xl font-bold text-[#172033]">{tabs.find(t => t.id === tab)?.label}</h2>
              </div>
            </div>

            {list.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#cfd5e3] py-14 text-center text-slate-500">
                Nenhum material publicado para {level}{turma && ` · ${turma}`} nesta seção.
              </div>
            ) : (
              <div className="divide-y divide-[#e7e5df] rounded-2xl border border-[#e4e2dc] bg-white">
                {list.map((item, i) => {
                  const content = (
                    <>
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf0ff] text-xs font-bold text-[#1d4ed8]">{String(i + 1).padStart(2, "0")}</span>
                        <div className="min-w-0">
                          <h3 className="truncate font-bold text-[#172033]">{item.title}</h3>
                          <p className="mt-1 text-xs text-slate-400">{level}{turma && ` · ${turma}`}</p>
                        </div>
                      </div>
                      {item.url ? (
                        <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#1d4ed8] opacity-80 transition group-hover:opacity-100">
                          <span className="hidden sm:inline">Abrir</span><ArrowUpRight className="h-4 w-4" />
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Em breve</span>
                      )}
                    </>
                  );
                  const rowClass = "group flex items-center justify-between gap-4 p-5";
                  return item.url ? (
                    <a
                      key={item.title}
                      href={resolveUrl(item.url)}
                      target="_blank"
                      rel={isExternal(item.url) ? "noopener noreferrer" : undefined}
                      className={`${rowClass} transition hover:bg-[#f8f9fc]`}
                    >{content}</a>
                  ) : (
                    <div key={item.title} className={rowClass}>{content}</div>
                  );
                })}
              </div>
            )}

            {hasPending && (
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-[#1a9b77]" /> Itens marcados como “Em breve” ainda não têm arquivo publicado.
              </p>
            )}
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-[#172033] p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-slate-300">Ficha técnica</span>
                <GraduationCap className="h-5 w-5 text-[#f3c969]" />
              </div>
              <div className="mt-6 space-y-4 text-sm">
                <div className="flex gap-3"><CalendarDays className="h-4 w-4 shrink-0 text-[#f3c969]" /><span>{d.course === "Técnico" ? "Curso anual" : "Curso organizado por períodos"}</span></div>
                <div className="flex gap-3"><Users className="h-4 w-4 shrink-0 text-[#f3c969]" /><span>{d.turmas.length ? "Turmas A e B" : "Curso superior de ADS"}</span></div>
                <div className="flex gap-3"><Download className="h-4 w-4 shrink-0 text-[#f3c969]" /><span>{total} {total === 1 ? "item" : "itens"} para {level}</span></div>
              </div>
            </div>
            <div className="rounded-2xl border border-[#e4e2dc] bg-white p-5">
              <span className="eyebrow">Objetivos</span>
              <ul className="mt-4 space-y-3 text-sm leading-5 text-slate-600">
                <li>• Acompanhar os conteúdos do ano letivo.</li>
                <li>• Revisar aulas e atividades com autonomia.</li>
                <li>• Preparar-se para avaliações e projetos.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#e7e5df] py-8">
        <div className="site-container text-xs text-slate-500">© {new Date().getFullYear()} Prof. Dr. Arlindo GSB Neto · IFPB Campus Esperança</div>
      </footer>
    </div>
  );
}
