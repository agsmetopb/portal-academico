/**
 * ============================================================
 *  CATÁLOGO DE DISCIPLINAS  —  este é o arquivo que você edita
 * ============================================================
 *
 * Cada material (slide, material de aula ou prova) tem:
 *
 *   title   Nome que o aluno vê.
 *   url     Link do material. Pode ser:
 *             • endereço completo:  "https://drive.google.com/..."
 *             • arquivo do próprio site (coloque o arquivo em public/arquivos/):
 *               "arquivos/eletronica/diodos.pdf"
 *           Sem `url`, o item aparece como "Em breve" (sem link).
 *   levels  (opcional) Só aparece nestes anos/períodos. Ex.: ["1º ano"].
 *           Sem `levels`, aparece em todos.
 *   turmas  (opcional) Só aparece nestas turmas. Ex.: ["Turma A"].
 *           Sem `turmas`, aparece em todas.
 *
 * Exemplo completo:
 *   { title: "Diodos e retificadores", url: "arquivos/eletronica/diodos.pdf",
 *     levels: ["2º ano"], turmas: ["Turma A"] }
 */

export type Course = "Técnico" | "ADS";
export type ResourceKind = "slides" | "materiais" | "provas";

export type Resource = {
  title: string;
  url?: string;
  levels?: string[];
  turmas?: string[];
};

export type Discipline = {
  slug: string;
  name: string;
  course: Course;
  code: string;
  summary: string;
  eyebrow: string;
  color: "blue" | "gold" | "teal" | "violet";
  levels: string[];
  turmas: string[];
  resources: Record<ResourceKind, Resource[]>;
};

const ANOS_TECNICO = ["1º ano", "2º ano", "3º ano"];
const TURMAS_TECNICO = ["Turma A", "Turma B"];
const PERIODOS_ADS = ["1º período", "2º período", "3º período", "4º período"];
const PERIODOS_TCC = ["5º período", "6º período"];

export const disciplines: Discipline[] = [
  {
    slug: "eletronica-analogica",
    name: "Eletrônica Analógica",
    course: "Técnico",
    code: "EEL · 01",
    summary: "Fundamentos, análise e aplicação de circuitos analógicos para sistemas de energia.",
    eyebrow: "Técnico Integrado · anual",
    color: "blue",
    levels: ANOS_TECNICO,
    turmas: TURMAS_TECNICO,
    resources: {
      slides: [
        { title: "Introdução aos semicondutores" },
        { title: "Diodos e retificadores" },
        { title: "Transistores BJT" },
      ],
      materiais: [
        { title: "Roteiro de laboratório 01" },
        { title: "Lista de exercícios — circuitos" },
        { title: "Tabela de componentes" },
      ],
      provas: [
        { title: "Avaliação 01 — circuitos" },
        { title: "Recuperação — diodos" },
      ],
    },
  },
  {
    slug: "projeto-integrador",
    name: "Projeto Integrador",
    course: "Técnico",
    code: "PIN · 02",
    summary: "Planejamento e desenvolvimento de soluções aplicadas em energias renováveis.",
    eyebrow: "Técnico Integrado · anual",
    color: "gold",
    levels: ANOS_TECNICO,
    turmas: TURMAS_TECNICO,
    resources: {
      slides: [
        { title: "Como definir um problema" },
        { title: "Cronograma e entregas" },
        { title: "Apresentação do protótipo" },
      ],
      materiais: [
        { title: "Modelo de canvas" },
        { title: "Guia de projeto" },
        { title: "Checklist da banca" },
      ],
      provas: [
        { title: "Rubrica de avaliação" },
        { title: "Exemplo de projeto anterior" },
      ],
    },
  },
  {
    slug: "energia-eolica-hidraulica-biomassa",
    name: "Energia Eólica, Hidráulica e Biomassa",
    course: "Técnico",
    code: "ERH · 03",
    summary: "Tecnologias, dimensionamento e impactos das principais fontes renováveis.",
    eyebrow: "Técnico Integrado · anual",
    color: "teal",
    levels: ANOS_TECNICO,
    turmas: TURMAS_TECNICO,
    resources: {
      slides: [
        { title: "Panorama das fontes renováveis" },
        { title: "Energia eólica" },
        { title: "Biomassa e ciclo do carbono" },
      ],
      materiais: [
        { title: "Mapa de potencial energético" },
        { title: "Ficha de visita técnica" },
        { title: "Glossário de renováveis" },
      ],
      provas: [
        { title: "Avaliação — fontes renováveis" },
        { title: "Estudo dirigido" },
      ],
    },
  },
  {
    slug: "iniciacao-cientifica",
    name: "Iniciação Científica (IC)",
    course: "ADS",
    code: "IC · 04",
    summary: "Métodos para transformar uma pergunta em investigação, projeto e comunicação científica.",
    eyebrow: "ADS · superior",
    color: "violet",
    levels: PERIODOS_ADS,
    turmas: [],
    resources: {
      slides: [
        { title: "Pergunta e hipótese" },
        { title: "Pesquisa bibliográfica" },
        { title: "Como apresentar resultados" },
      ],
      materiais: [
        { title: "Modelo de projeto" },
        { title: "Normas para referências" },
        { title: "Ficha de leitura" },
      ],
      provas: [
        { title: "Atividade — problema de pesquisa" },
        { title: "Avaliação final" },
      ],
    },
  },
  {
    slug: "robotica",
    name: "Robótica",
    course: "Técnico",
    code: "ROB · 05",
    summary: "Sensores, atuadores e programação de sistemas robóticos aplicados a energias renováveis.",
    eyebrow: "Técnico Integrado · anual",
    color: "blue",
    levels: ANOS_TECNICO,
    turmas: TURMAS_TECNICO,
    resources: {
      slides: [
        { title: "Introdução à robótica" },
        { title: "Sensores e atuadores" },
        { title: "Microcontroladores" },
      ],
      materiais: [
        { title: "Roteiro de montagem" },
        { title: "Lista de componentes" },
        { title: "Códigos de exemplo" },
      ],
      provas: [
        { title: "Avaliação prática" },
        { title: "Desafio de robótica" },
      ],
    },
  },
  {
    slug: "tcc",
    name: "Trabalho de Conclusão de Curso (TCC)",
    course: "ADS",
    code: "TCC · 06",
    summary: "Orientações para planejar, escrever e defender o trabalho final do curso.",
    eyebrow: "ADS · superior",
    color: "gold",
    levels: PERIODOS_TCC,
    turmas: [],
    resources: {
      slides: [
        { title: "Escolha do tema e orientador" },
        { title: "Estrutura do trabalho" },
        { title: "Como se preparar para a banca" },
      ],
      materiais: [
        { title: "Modelo de projeto de TCC" },
        { title: "Normas ABNT" },
        { title: "Cronograma de entregas" },
      ],
      provas: [
        { title: "Rubrica da banca" },
        { title: "Exemplo de TCC anterior" },
      ],
    },
  },
];

/** Todos os anos/períodos existentes, sem repetição, na ordem do catálogo. */
export const allLevels: string[] = Array.from(new Set(disciplines.flatMap(d => d.levels)));
