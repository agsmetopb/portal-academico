import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="site-container py-24">
      <Link href="/" className="font-bold text-[#1d4ed8]">← Voltar ao início</Link>
      <div className="eyebrow mt-10">Erro 404</div>
      <h1 className="mt-3 text-4xl font-bold tracking-[-.04em] text-[#172033]">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-slate-500">O endereço que você tentou abrir não existe neste portal.</p>
    </div>
  );
}
