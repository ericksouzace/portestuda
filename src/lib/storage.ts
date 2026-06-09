const KEY = "portfix-v1";

export interface Progress {
  topicsDone: Record<string, boolean>;
  topicScores: Record<string, { correct: number; total: number; updatedAt: number }>;
  lastSimulado?: { score: number; total: number; date: number; wrong: { qIndex: number; topicId?: string }[] };
  bestSimulado?: number;
}

const DEFAULT: Progress = { topicsDone: {}, topicScores: {} };

function read(): Progress {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    return { ...DEFAULT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT;
  }
}

function write(p: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent("portfix-progress"));
}

export const storage = {
  get: read,
  markTopicDone(id: string) {
    const p = read();
    p.topicsDone[id] = true;
    write(p);
  },
  setTopicScore(id: string, correct: number, total: number) {
    const p = read();
    p.topicScores[id] = { correct, total, updatedAt: Date.now() };
    write(p);
  },
  saveSimulado(score: number, total: number, wrong: { qIndex: number; topicId?: string }[]) {
    const p = read();
    p.lastSimulado = { score, total, date: Date.now(), wrong };
    p.bestSimulado = Math.max(p.bestSimulado ?? 0, score);
    write(p);
  },
  reset() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(KEY);
    window.dispatchEvent(new CustomEvent("portfix-progress"));
  },
};

import { useEffect, useState } from "react";
export function useProgress(): Progress {
  const [p, setP] = useState<Progress>(DEFAULT);
  useEffect(() => {
    setP(read());
    const handler = () => setP(read());
    window.addEventListener("portfix-progress", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("portfix-progress", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);
  return p;
}
