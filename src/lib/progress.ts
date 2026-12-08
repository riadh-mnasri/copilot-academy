// © 2026 Riadh MNASRI. MIT License.
// Learner progress in localStorage, exposed through useSyncExternalStore.
"use client";
import { BRAND } from "./brand";

import { useSyncExternalStore } from "react";

const KEY = BRAND.progressKey;

export interface QuizResult { score: number; total: number; date: string }
export interface Progress {
  read: string[];
  quizzes: Record<string, QuizResult>; // best result per module slug, "exam" for the final exam
}

const EMPTY: Progress = { read: [], quizzes: {} };
const listeners = new Set<() => void>();
let lastRaw: string | null | undefined;
let lastValue: Progress = EMPTY;

function snapshot(): Progress {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      lastValue = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
    } catch {
      lastValue = EMPTY;
    }
  }
  return lastValue;
}

function write(next: Progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (private mode): progress is simply not kept.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function markRead(slug: string) {
  const current = snapshot();
  if (!current.read.includes(slug)) write({ ...current, read: [...current.read, slug] });
}

export function saveQuiz(key: string, result: QuizResult) {
  const current = snapshot();
  const best = current.quizzes[key];
  if (!best || result.score / result.total >= best.score / best.total) {
    write({ ...current, quizzes: { ...current.quizzes, [key]: result } });
  }
}

export function resetProgress() {
  write(EMPTY);
}

export const PASS_RATIO = 0.8;
export const isPassed = (r?: QuizResult) => !!r && r.score / r.total >= PASS_RATIO;
