import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import type { Topic } from "@/data/content";
import { TOPICS, type Question } from "@/data/content";
import { storage } from "@/lib/storage";

export const Route = createFileRoute("/topico/$id")({
  head: ({ params }) => {
    const t = TOPICS.find((x) => x.id === params.id);
    const title = t ? `${t.titulo} — PortFix` : "Tópico — PortFix";

    return {
      meta: [
        { title },
        {
          name: "description",
          content: t
            ? `Estude ${t.titulo} com resumo, exemplos, mapa, flashcards e questões.`
            : "Tópico de estudo.",
        },
      ],
    };
  },
  loader: ({ params }): { topic: Topic } => {
    const t = TOPICS.find((x) => x.id === params.id);
    if (!t) throw notFound();
    return { topic: t };
  },
  component: TopicPage,
  notFoundComponent: () => (
    <div className="p-8 text-center">
      Tópico não encontrado.{" "}
      <Link to="/" className="text-gold underline">
        Voltar
      </Link>
    </div>
  ),
});

type Tab =
  | "resumo"
  | "exemplos"
  | "mapa"
  | "questoes"
  | "flashcards"
  | "revisao";

const TABS: { id: Tab; label: string }[] = [
  { id: "resumo", label: "Resumo" },
  { id: "exemplos", label: "Exemplos" },
  { id: "mapa", label: "Mapa" },
  { id: "questoes", label: "Questões" },
  { id: "flashcards", label: "Flashcards" },
  { id: "revisao", label: "3 min" },
];

function getMethodSteps(text: string) {
  const match = text.match(
    /^Método em 5 passos:\s*1\)\s*(.*?);\s*2\)\s*(.*?);\s*3\)\s*(.*?);\s*4\)\s*(.*?);\s*5\)\s*(.*?)\.?$/i,
  );

  return match ? match.slice(1).map((step) => step.trim()) : null;
}

function SummaryItem({ text }: { text: string }) {
  const steps = getMethodSteps(text);

  if (steps) {
    return (
      <li className="block">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-gold text-lg">✦</span>
          <span className="font-semibold">Método em 5 passos</span>
        </div>

        <div className="method-grid">
          {steps.map((step) => (
            <div key={step} className="method-step">
              <span>{step}</span>
            </div>
          ))}
        </div>
      </li>
    );
  }

  return (
    <li className="flex gap-2">
      <span className="text-gold">•</span>
      <span>{text}</span>
    </li>
  );
}

function TopicPage() {
  const { topic } = Route.useLoaderData() as { topic: Topic };
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("resumo");

  function concluir() {
    storage.markTopicDone(topic.id);
    alert("Tópico concluído! Continue firme — pequenos passos vencem qualquer prova. 🏆");
    router.navigate({ to: "/" });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-32">
      <Link to="/" className="text-sm text-muted-foreground">
        ← Início
      </Link>

      <div className="card-glass study-hero rounded-3xl p-5 mt-3">
        <h1 className="text-2xl font-bold leading-tight relative z-10">
          {topic.titulo}
        </h1>
        <div className="text-xs text-gold font-semibold mt-1 relative z-10">
          Tópico {String(topic.numero).padStart(2, "0")}
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`chip whitespace-nowrap !text-sm ${
              tab === t.id ? "ring-gold text-gold" : ""
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {tab === "resumo" && (
          <div className="card-glass summary-card rounded-2xl p-5">
            <ul className="summary-list space-y-3 text-sm leading-relaxed">
              {topic.resumo.map((r, i) => (
                <SummaryItem key={i} text={r} />
              ))}
            </ul>
          </div>
        )}

        {tab === "exemplos" && (
          <div className="space-y-3">
            {topic.exemplos.map((e, i) => (
              <div key={i} className="card-glass rounded-2xl p-4">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span
                    className={`chip ${
                      e.correct
                        ? "text-[oklch(0.85_0.18_150)]"
                        : "text-[oklch(0.78_0.2_25)]"
                    }`}
                  >
                    {e.correct ? "Correto" : "Incorreto"}
                  </span>
                </div>

                <p className="italic">"{e.phrase}"</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {e.reason}
                </p>

                {e.fix && (
                  <p className="text-sm mt-2">
                    <span className="text-gold">Forma adequada:</span>{" "}
                    {e.fix}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "mapa" && (
          <div className="space-y-3">
            {topic.mapa.map((m, i) => (
              <div key={i} className="card-glass rounded-2xl p-4">
                <div className="text-gold font-semibold text-sm">
                  {m.tema}
                </div>

                <div className="text-sm mt-2 grid grid-cols-1 gap-1">
                  <div>
                    <span className="chip mr-2">regra</span>
                    {m.regra}
                  </div>
                  <div>
                    <span className="chip mr-2">exemplo</span>
                    {m.exemplo}
                  </div>
                  <div>
                    <span className="chip mr-2">pegadinha</span>
                    {m.pegadinha}
                  </div>
                  <div>
                    <span className="chip mr-2">dica</span>
                    {m.dica}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "questoes" && (
          <Quiz topicId={topic.id} questions={topic.questoes} />
        )}

        {tab === "flashcards" && (
          <Flashcards cards={topic.flashcards} />
        )}

        {tab === "revisao" && (
          <div className="card-glass rounded-2xl p-5 space-y-4 text-sm">
            <div>
              <h3 className="text-gold font-semibold mb-2">
                5 pontos essenciais
              </h3>
              <ol className="list-decimal list-inside space-y-1">
                {topic.revisao.essenciais.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-gold font-semibold mb-2">
                3 erros a evitar
              </h3>
              <ul className="list-disc list-inside space-y-1">
                {topic.revisao.evitar.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-gold font-semibold mb-2">
                3 pegadinhas prováveis
              </h3>
              <ul className="list-disc list-inside space-y-1">
                {topic.revisao.pegadinhas.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-3">
              <span className="chip mr-2">memorize</span>
              <span className="font-semibold">
                {topic.revisao.fraseFinal}
              </span>
            </div>
          </div>
        )}
      </div>

      <button onClick={concluir} className="btn-primary w-full mt-8">
        Concluir tópico
      </button>
    </div>
  );
}

function Quiz({
  topicId,
  questions,
}: {
  topicId: string;
  questions: Question[];
}) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const answered = selected !== null;

  function next() {
    if (idx + 1 >= questions.length) {
      const finalCorrect = correct + (selected === q.answer ? 1 : 0);
      storage.setTopicScore(topicId, finalCorrect, questions.length);
      setCorrect(finalCorrect);
      setDone(true);
      return;
    }

    if (selected === q.answer) setCorrect((c) => c + 1);
    setIdx((i) => i + 1);
    setSelected(null);
  }

  function reset() {
    setIdx(0);
    setSelected(null);
    setCorrect(0);
    setDone(false);
  }

  if (done) {
    const pct = Math.round((correct / questions.length) * 100);

    return (
      <div className="card-glass rounded-2xl p-6 text-center">
        <div className="text-gold font-semibold">Resultado</div>
        <div className="text-4xl font-bold mt-2">
          {correct}/{questions.length}
        </div>
        <div className="text-sm text-muted-foreground mt-1">
          {pct}% de acertos
        </div>
        <button onClick={reset} className="btn-primary mt-5">
          Refazer
        </button>
      </div>
    );
  }

  return (
    <div className="card-glass rounded-2xl p-5">
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
        <span>
          Questão {idx + 1} de {questions.length}
        </span>
        <span className="chip">{q.difficulty}</span>
      </div>

      <p className="font-medium leading-relaxed">{q.q}</p>

      <div className="mt-4 space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = answered && i === q.answer;
          const isWrong = answered && i === selected && selected !== q.answer;

          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => setSelected(i)}
              className={`w-full text-left p-3 rounded-xl border text-sm transition-colors
                ${
                  isCorrect
                    ? "border-[oklch(0.6_0.18_150)] bg-[oklch(0.4_0.1_150/0.25)]"
                    : ""
                }
                ${
                  isWrong
                    ? "border-[oklch(0.6_0.2_25)] bg-[oklch(0.4_0.15_25/0.25)]"
                    : ""
                }
                ${!answered && selected === i ? "ring-gold" : ""}
                ${!answered ? "hover:bg-white/5 border-border" : "border-border"}`}
            >
              <span className="font-mono text-gold mr-2">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-4 text-sm">
          <div
            className={
              selected === q.answer
                ? "text-[oklch(0.85_0.18_150)]"
                : "text-[oklch(0.8_0.2_25)]"
            }
          >
            {selected === q.answer
              ? "✓ Correto!"
              : `✗ Gabarito: ${String.fromCharCode(65 + q.answer)}`}
          </div>

          <p className="mt-2 text-muted-foreground">{q.explanation}</p>

          <button onClick={next} className="btn-primary w-full mt-4">
            {idx + 1 >= questions.length ? "Ver resultado" : "Próxima"}
          </button>
        </div>
      )}
    </div>
  );
}

function Flashcards({ cards }: { cards: { front: string; back: string }[] }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const c = cards[idx];

  return (
    <div>
      <div
        onClick={() => setFlipped((f) => !f)}
        className="card-glass rounded-2xl p-8 min-h-52 grid place-items-center text-center cursor-pointer select-none"
      >
        <div>
          <div className="text-xs text-gold font-semibold mb-3">
            {flipped ? "Resposta" : "Pergunta"} · {idx + 1}/{cards.length}
          </div>

          <p className="text-lg leading-snug">
            {flipped ? c.back : c.front}
          </p>

          <div className="text-xs text-muted-foreground mt-4">
            toque para virar
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <button
          onClick={() => {
            setIdx((i) => (i - 1 + cards.length) % cards.length);
            setFlipped(false);
          }}
          className="btn-ghost text-sm"
        >
          Anterior
        </button>

        <button
          onClick={() => {
            setIdx((i) => (i + 1) % cards.length);
            setFlipped(false);
          }}
          className="btn-primary text-sm"
        >
          Próximo
        </button>
      </div>
    </div>
  );
}