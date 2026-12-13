import type { Resource } from "@/data/disciplines";

/** Transforma o `url` do catálogo em um endereço utilizável no navegador. */
export function resolveUrl(url: string): string {
  if (/^(https?:|mailto:)/i.test(url)) return url;
  // Arquivo do próprio site (public/arquivos/...): respeita o endereço do GitHub Pages.
  return `${import.meta.env.BASE_URL}${url.replace(/^\.?\//, "")}`;
}

export const isExternal = (url: string) => /^https?:/i.test(url);

/** O material vale para o ano/período e a turma escolhidos? */
export function matches(r: Resource, level: string, turma: string): boolean {
  const levelOk = !r.levels || r.levels.includes(level);
  const turmaOk = !r.turmas || !turma || r.turmas.includes(turma);
  return levelOk && turmaOk;
}

/** Minúsculas e sem acentos, para a busca encontrar "eletronica" ao digitar "Eletrônica". */
export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
