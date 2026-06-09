import { createFileRoute, Link } from "@tanstack/react-router";
import { TOPICS } from "@/data/content";
import { useProgress } from "@/lib/storage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PortFix — Português Jurídico" },
      {
        name: "description",
        content:
          "Aplicativo de revisão rápida para prova de Português Jurídico, fiel ao slide.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const progress = useProgress();
  const concluidos = Object.values(progress.topicsDone).filter(Boolean).length;
  const total = TOPICS.length;
  const pct = Math.round((concluidos / total) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-8">
      <header className="mb-6 card-glass study-hero rounded-3xl p-5">
        <div className="flex items-center gap-3 relative z-10">
          <div className="size-12 rounded-2xl bg-gold grid place-items-center font-serif text-xl font-bold ring-gold">
            §
          </div>
          <div>
            <h1 className="text-2xl font-bold leading-tight">PortFix</h1>
            <p className="text-xs text-muted-foreground">
              Português Jurídico — revisão fiel ao slide
            </p>
          </div>
        </div>
      </header>

      <section className="card-glass rounded-2xl p-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Seu progresso</span>
          <span className="text-sm font-semibold text-gold">
            {concluidos}/{total}
          </span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <Link to="/simulado" className="btn-primary text-center text-sm">
            Simulado Geral
          </Link>
          <Link to="/revisao-final" className="btn-ghost text-center text-sm">
            Revisão Final
          </Link>
        </div>
      </section>

      <h2 className="text-lg font-semibold mb-3 px-1">Tópicos do slide</h2>

      <div className="grid gap-3">
        {TOPICS.map((t) => {
          const score = progress.topicScores[t.id];
          const done = progress.topicsDone[t.id];
          const topicPct = done
            ? 100
            : score
              ? Math.round((score.correct / score.total) * 100)
              : 0;

          return (
            <Link
              key={t.id}
              to="/topico/$id"
              params={{ id: t.id }}
              className="card-glass rounded-2xl p-4 block active:scale-[.99] transition-transform"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs text-gold font-semibold mb-1">
                    {String(t.numero).padStart(2, "0")}
                  </div>
                  <h3 className="text-base font-semibold leading-snug">
                    {t.titulo}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {t.keywords.map((k) => (
                      <span key={k} className="chip">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  className={`chip whitespace-nowrap ${
                    done ? "text-gold ring-gold" : ""
                  }`}
                >
                  {done ? "concluído" : "pendente"}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="progress-bar flex-1">
                  <div
                    className="progress-fill"
                    style={{ width: `${topicPct}%` }}
                  />
                </div>
                <span className="btn-primary text-xs !py-1.5 !px-3">
                  Estudar
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <footer className="text-center text-xs text-muted-foreground mt-8">
        Conteúdo organizado para revisão rápida de Português Jurídico.
      </footer>
    </div>
  );
}