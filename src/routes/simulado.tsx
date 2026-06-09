import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SIMULADO, TOPICS } from "@/data/content";
import { storage, useProgress } from "@/lib/storage";

export const Route = createFileRoute("/simulado")({
  head: () => ({
    meta: [
      { title: "Simulado Geral — PortFix" },
      { name: "description", content: "30 questões mistas baseadas no slide de Português Jurídico." },
    ],
  }),
  component: SimuladoPage,
});

function SimuladoPage() {
  const progress = useProgress();
  const questions = useMemo(() => SIMULADO, []);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const answered = answers[idx] !== null;

  function select(i: number) {
    if (answered) return;
    setAnswers((arr) => arr.map((v, k) => (k === idx ? i : v)));
  }

  function next() {
    if (idx + 1 >= questions.length) {
      finish();
      return;
    }
    setIdx((i) => i + 1);
  }

  function finish() {
    const correct = answers.reduce<number>((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0);
    const wrong = answers
      .map((a, i) => ({ qIndex: i, topicId: questions[i].topicId, ok: a === questions[i].answer }))
      .filter((x) => !x.ok)
      .map(({ qIndex, topicId }) => ({ qIndex, topicId }));
    storage.saveSimulado(correct, questions.length, wrong);
    setDone(true);
  }

  function reset() {
    setIdx(0); setAnswers(questions.map(() => null)); setDone(false);
  }

  if (done) {
    const last = progress.lastSimulado;
    const correct = last?.score ?? 0;
    const pct = Math.round((correct / questions.length) * 100);
    const wrongByTopic = new Map<string, number>();
    last?.wrong.forEach((w) => { if (w.topicId) wrongByTopic.set(w.topicId, (wrongByTopic.get(w.topicId) ?? 0) + 1); });
    const fracos = [...wrongByTopic.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);

    return (
      <div className="mx-auto max-w-3xl px-4 pt-6 pb-24">
        <Link to="/" className="text-sm text-muted-foreground">← Início</Link>
        <div className="card-glass rounded-2xl p-6 mt-3 text-center">
          <div className="text-gold font-semibold">Simulado finalizado</div>
          <div className="text-5xl font-bold mt-2">{correct}/{questions.length}</div>
          <div className="text-sm text-muted-foreground mt-1">{pct}% de acertos · melhor: {progress.bestSimulado ?? correct}</div>
        </div>
        {fracos.length > 0 && (
          <div className="card-glass rounded-2xl p-5 mt-4">
            <h3 className="text-gold font-semibold mb-2">Tópicos para revisar</h3>
            <ul className="space-y-2">
              {fracos.map(([tid, n]) => {
                const t = TOPICS.find((x) => x.id === tid);
                if (!t) return null;
                return (
                  <li key={tid} className="flex items-center justify-between">
                    <Link to="/topico/$id" params={{ id: t.id }} className="underline text-sm">{t.titulo}</Link>
                    <span className="chip">{n} erro{n > 1 ? "s" : ""}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <div className="card-glass rounded-2xl p-5 mt-4">
          <h3 className="text-gold font-semibold mb-2">Erros</h3>
          <ul className="space-y-3 text-sm">
            {last?.wrong.map((w) => {
              const qq = questions[w.qIndex];
              return (
                <li key={w.qIndex}>
                  <div className="font-medium">{w.qIndex + 1}. {qq.q}</div>
                  <div className="text-muted-foreground mt-1">Gabarito: {String.fromCharCode(65 + qq.answer)}. {qq.options[qq.answer]}</div>
                </li>
              );
            })}
            {last?.wrong.length === 0 && <li className="text-muted-foreground">Nenhum erro 🎉</li>}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button onClick={reset} className="btn-ghost">Refazer</button>
          <Link to="/" className="btn-primary text-center">Início</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-24">
      <Link to="/" className="text-sm text-muted-foreground">← Início</Link>
      <h1 className="text-2xl font-bold mt-2">Simulado Geral</h1>
      <div className="text-xs text-muted-foreground mt-1">30 questões mistas · fiel ao slide</div>

      <div className="card-glass rounded-2xl p-5 mt-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <span>Questão {idx + 1} de {questions.length}</span>
          <span className="chip">{q.difficulty}</span>
        </div>
        <p className="font-medium leading-relaxed">{q.q}</p>
        <div className="mt-4 space-y-2">
          {q.options.map((opt, i) => {
            const sel = answers[idx];
            const isCorrect = answered && i === q.answer;
            const isWrong = answered && i === sel && sel !== q.answer;
            return (
              <button
                key={i}
                disabled={answered}
                onClick={() => select(i)}
                className={`w-full text-left p-3 rounded-xl border text-sm transition-colors
                  ${isCorrect ? "border-[oklch(0.6_0.18_150)] bg-[oklch(0.4_0.1_150/0.25)]" : ""}
                  ${isWrong ? "border-[oklch(0.6_0.2_25)] bg-[oklch(0.4_0.15_25/0.25)]" : ""}
                  ${!answered ? "hover:bg-white/5 border-border" : "border-border"}`}
              >
                <span className="font-mono text-gold mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
              </button>
            );
          })}
        </div>
        {answered && (
          <div className="mt-4 text-sm">
            <div className={answers[idx] === q.answer ? "text-[oklch(0.85_0.18_150)]" : "text-[oklch(0.8_0.2_25)]"}>
              {answers[idx] === q.answer ? "✓ Correto!" : `✗ Gabarito: ${String.fromCharCode(65 + q.answer)}`}
            </div>
            <p className="mt-2 text-muted-foreground">{q.explanation}</p>
            {q.topicId && (
              <Link to="/topico/$id" params={{ id: q.topicId }} className="text-gold text-xs underline mt-2 inline-block">
                Revisar tópico
              </Link>
            )}
            <button onClick={next} className="btn-primary w-full mt-4">
              {idx + 1 >= questions.length ? "Finalizar" : "Próxima"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
