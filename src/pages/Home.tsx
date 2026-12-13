import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, BookOpen, CalendarDays, GraduationCap, Search, Sparkles, Users } from "lucide-react";
import Brand from "@/components/Brand";
import ScrollLink from "@/components/ScrollLink";
import { allLevels, disciplines, type Course, type Discipline } from "@/data/disciplines";
import { normalize } from "@/lib/links";

const badgeColor: Record<Discipline["color"], string> = {
  blue: "bg-[#eaf0ff] text-[#1d4ed8]",
  gold: "bg-[#fff3d2] text-[#9a6700]",
  teal: "bg-[#e5f6f0] text-[#19715a]",
  violet: "bg-[#f0eaff] text-[#7356b3]",
};

const selectClass = "min-h-11 rounded-xl border-0 bg-[#f8f8f6] px-4 text-sm font-semibold text-slate-700 outline-none";

export default function Home() {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState<"Todos" | Course>("Todos");
  const [level, setLevel] = useState("Todos");

  useEffect(() => { document.title = "Portal Acadêmico do Prof. Arlindo"; }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return disciplines.filter(d => {
      const titles = Object.values(d.resources).flat().map(r => r.title).join(" ");
      const haystack = normalize(`${d.name} ${d.summary} ${titles}`);
      return (course === "Todos" || d.course === course)
        && (level === "Todos" || d.levels.includes(level))
        && haystack.includes(q);
    });
  }, [query, course, level]);

  const anosTecnicos = Math.max(0, ...disciplines.filter(d => d.course === "Técnico").map(d => d.levels.length));

  return (
    <div className="min-h-screen bg-[#fbfaf6]">
      <header className="border-b border-[#e7e5df] bg-[#fbfaf6]/95">
        <div className="site-container flex h-[76px] items-center justify-between">
          <Brand />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <ScrollLink to="disciplinas" className="transition hover:text-[#1d4ed8]">Disciplinas</ScrollLink>
            <ScrollLink to="sobre" className="transition hover:text-[#1d4ed8]">Sobre o professor</ScrollLink>
          </nav>
          <ScrollLink to="disciplinas" className="rounded-full bg-[#1d4ed8] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1741b4]">
            Acessar materiais <ArrowRight className="ml-1 inline h-4 w-4" />
          </ScrollLink>
        </div>
      </header>

      <main>
        <section className="paper-grid relative overflow-hidden border-b border-[#e7e5df]">
          <div className="site-container grid gap-12 py-16 md:grid-cols-[1.2fr_.8fr] md:items-end md:py-24">
            <div className="max-w-3xl">
              <div className="eyebrow mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#f3c969]" /> IFPB Campus Esperança · Ensino técnico e superior
              </div>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-.045em] text-[#172033] sm:text-6xl">
                Material de aula, <span className="text-[#1d4ed8]">sem perder tempo.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Um espaço direto para acompanhar as disciplinas ministradas pelo Prof. Dr. Arlindo GSB Neto — do primeiro slide à prova anterior.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ScrollLink to="disciplinas" className="rounded-full bg-[#1d4ed8] px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#f3c969] transition hover:translate-y-0.5">
                  Encontrar uma disciplina <ArrowRight className="ml-1 inline h-4 w-4" />
                </ScrollLink>
                <ScrollLink to="sobre" className="rounded-full border border-[#d7d9df] bg-white/60 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[#1d4ed8]">
                  Conhecer o professor
                </ScrollLink>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[1.4rem] border border-[#dfe3eb] bg-white p-6 shadow-[12px_12px_0_#edf0f5]">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Caderno de bordo</span>
                  <Sparkles className="h-5 w-5 text-[#f3b83f]" />
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#eaf0ff] p-4"><BookOpen className="h-5 w-5 text-[#1d4ed8]" /><strong className="mt-5 block text-2xl">{String(disciplines.length).padStart(2, "0")}</strong><span className="text-xs text-slate-500">disciplinas</span></div>
                  <div className="rounded-xl bg-[#fff6df] p-4"><CalendarDays className="h-5 w-5 text-[#b77908]" /><strong className="mt-5 block text-2xl">{String(anosTecnicos).padStart(2, "0")}</strong><span className="text-xs text-slate-500">anos técnicos</span></div>
                  <div className="rounded-xl bg-[#edf8f3] p-4"><Users className="h-5 w-5 text-[#177b61]" /><strong className="mt-5 block text-2xl">A / B</strong><span className="text-xs text-slate-500">turmas</span></div>
                  <div className="rounded-xl bg-[#f2edff] p-4"><GraduationCap className="h-5 w-5 text-[#7356b3]" /><strong className="mt-5 block text-2xl">ADS</strong><span className="text-xs text-slate-500">curso superior</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="disciplinas" className="site-container scroll-mt-4 py-16 md:py-20">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="eyebrow mb-3">Biblioteca de disciplinas</div>
              <h2 className="text-3xl font-bold tracking-[-.03em] text-[#172033]">O que você precisa estudar hoje?</h2>
              <p className="mt-2 text-slate-500">Filtre por curso ou encontre uma disciplina pelo nome.</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500" aria-live="polite">
              <span className="font-bold text-[#172033]">{filtered.length}</span> {filtered.length === 1 ? "resultado" : "resultados"}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#e4e2dc] bg-white p-3 shadow-sm md:flex-row">
            <label className="relative flex min-h-11 flex-1 items-center">
              <Search className="absolute left-4 h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Buscar disciplina ou conteúdo..."
                aria-label="Buscar disciplina ou conteúdo"
                className="h-full w-full rounded-xl bg-[#f8f8f6] pl-11 pr-4 text-sm outline-none placeholder:text-slate-400 focus:bg-[#f0f4ff]"
              />
            </label>
            <select value={course} onChange={e => setCourse(e.target.value as "Todos" | Course)} aria-label="Filtrar por curso" className={selectClass}>
              <option value="Todos">Todos os cursos</option>
              <option value="Técnico">Técnico Integrado</option>
              <option value="ADS">ADS</option>
            </select>
            <select value={level} onChange={e => setLevel(e.target.value)} aria-label="Filtrar por ano ou período" className={selectClass}>
              <option value="Todos">Todos os anos/períodos</option>
              {allLevels.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {filtered.map(d => (
              <Link
                key={d.slug}
                href={`/disciplina/${d.slug}`}
                className="group flex min-h-[245px] flex-col justify-between rounded-[1.25rem] border border-[#e4e2dc] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#aec2ff] hover:shadow-[8px_8px_0_#edf1fc]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${badgeColor[d.color]}`}>{d.eyebrow}</span>
                    <span className="font-mono text-xs text-slate-400">{d.code}</span>
                  </div>
                  <h3 className="mt-7 text-2xl font-bold tracking-[-.03em] text-[#172033] group-hover:text-[#1d4ed8]">{d.name}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">{d.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-dashed border-[#e5e3dd] pt-4 text-sm font-bold text-[#1d4ed8]">
                  <span>{d.course === "Técnico" ? "Anual · turmas A e B" : "Organizado por período"}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#cfd5e3] py-14 text-center text-slate-500">
              Nenhuma disciplina encontrada. Tente outro termo ou filtro.
            </div>
          )}
        </section>

        <section id="sobre" className="scroll-mt-4 border-y border-[#e7e5df] bg-[#f4f0e7]">
          <div className="site-container grid gap-10 py-14 md:grid-cols-[.8fr_1.2fr] md:items-center">
            <div>
              <div className="eyebrow mb-3">Sobre o professor</div>
              <h2 className="text-3xl font-bold tracking-[-.03em] text-[#172033]">Ensino que conecta teoria, prática e território.</h2>
            </div>
            <div className="max-w-2xl text-[15px] leading-7 text-slate-600">
              <p>O Prof. Dr. Arlindo GSB Neto atua no IFPB Campus Esperança, acompanhando estudantes do Curso Técnico Integrado em Energias Renováveis e do curso superior de ADS.</p>
              <p className="mt-4">Este portal reúne os materiais de cada disciplina em uma estrutura simples: escolha o ano ou período, selecione a turma e acesse o conteúdo que precisa.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-container flex flex-col gap-3 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Prof. Dr. Arlindo GSB Neto</span>
        <span>IFPB · Campus Esperança</span>
      </footer>
    </div>
  );
}
