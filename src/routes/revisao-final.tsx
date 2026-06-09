import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { REVISAO_FINAL } from "@/data/content";

export const Route = createFileRoute("/revisao-final")({
  head: () => ({
    meta: [
      { title: "Revisão Final — PortFix" },
      { name: "description", content: "Resumo ultra compacto do slide, com perguntas rápidas." },
    ],
  }),
  component: RevisaoFinal,
});

function RevisaoFinal() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-24">
      <Link to="/" className="text-sm text-muted-foreground">← Início</Link>
      <h1 className="text-2xl font-bold mt-2">Revisão Final do Slide</h1>

      <section className="card-glass rounded-2xl p-5 mt-4">
        <h2 className="text-gold font-semibold mb-2">Resumo ultra compacto</h2>
        <ul className="space-y-1.5 text-sm">
          {REVISAO_FINAL.resumo.map((r, i) => (
            <li key={i} className="flex gap-2"><span className="text-gold">›</span>{r}</li>
          ))}
        </ul>
      </section>

      <section className="card-glass rounded-2xl p-5 mt-4">
        <h2 className="text-gold font-semibold mb-2">Conectivos essenciais</h2>
        <div className="grid grid-cols-1 gap-2 text-sm">
          {REVISAO_FINAL.conectivos.map((c) => (
            <div key={c.c} className="flex items-center justify-between border-b border-border pb-1.5">
              <span className="font-medium">{c.c}</span>
              <span className="chip">{c.s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card-glass rounded-2xl p-5 mt-4">
        <h2 className="text-gold font-semibold mb-2">Erros gramaticais mais cobrados</h2>
        <ul className="space-y-1.5 text-sm">
          {REVISAO_FINAL.erros.map((e, i) => (
            <li key={i} className="flex gap-2"><span className="text-gold">✗</span>{e}</li>
          ))}
        </ul>
      </section>

      <section className="card-glass rounded-2xl p-5 mt-4">
        <h2 className="text-gold font-semibold mb-3">20 perguntas rápidas</h2>
        <ol className="space-y-2 text-sm">
          {REVISAO_FINAL.perguntas.map((p, i) => (
            <li key={i} className="border-b border-border pb-2">
              <button
                onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                className="text-left w-full flex justify-between items-start gap-2"
              >
                <span><span className="text-gold font-mono mr-2">{i + 1}.</span>{p.q}</span>
                <span className="chip whitespace-nowrap">{open[i] ? "ocultar" : "mostrar"}</span>
              </button>
              {open[i] && <div className="mt-1.5 text-muted-foreground pl-6">→ {p.a}</div>}
            </li>
          ))}
        </ol>
      </section>

      <div className="text-center mt-6">
        <Link to="/simulado" className="btn-primary inline-block">Ir para o Simulado</Link>
      </div>
    </div>
  );
}
