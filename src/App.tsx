import { useEffect } from "react";
import { Route, Router, Switch, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import ErrorBoundary from "./components/ErrorBoundary";
import Discipline from "./pages/Discipline";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// Ao trocar de página, volta ao topo (comportamento esperado por quem navega).
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [location]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      {/* Rotas por "#" (ex.: /#/disciplina/projeto-integrador): funcionam no GitHub Pages
          sem configuração de servidor e sem erro 404 ao recarregar a página. */}
      <Router hook={useHashLocation}>
        <ScrollToTop />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/disciplina/:slug">
            {params => <Discipline key={params.slug} slug={params.slug} />}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </Router>
    </ErrorBoundary>
  );
}
