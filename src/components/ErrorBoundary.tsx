import { Component, type ReactNode } from "react";

export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="site-container py-24 text-center">
        <h1 className="text-2xl font-bold text-[#172033]">Algo deu errado.</h1>
        <p className="mt-3 text-slate-500">Recarregue a página para tentar de novo.</p>
        <button onClick={() => location.reload()} className="mt-6 rounded-full bg-[#1d4ed8] px-5 py-3 text-sm font-bold text-white">Recarregar</button>
      </div>
    );
  }
}
