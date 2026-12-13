import type { ReactNode } from "react";

/**
 * Rolagem suave até uma seção da mesma página.
 * (Como o site usa rotas por "#", um <a href="#secao"> comum quebraria a navegação.)
 */
export default function ScrollLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#/`}
      className={className}
      onClick={e => {
        e.preventDefault();
        document.getElementById(to)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
