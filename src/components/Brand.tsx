import { Link } from "wouter";

export default function Brand({ showSubtitle = true }: { showSubtitle?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d4ed8] text-sm font-bold text-white shadow-[4px_4px_0_#f3c969]">GSB</span>
      <span className="hidden leading-tight sm:block">
        <strong className="block text-[15px]">Portal acadêmico</strong>
        {showSubtitle && <small className="text-xs text-slate-500">Prof. Arlindo GSB Neto</small>}
      </span>
    </Link>
  );
}
