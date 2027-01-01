// Finds the ready-made answer that fits a typed question, by counting keywords.
// Plain word matching in the browser: no AI, nothing is stored or sent.

/** Lower case, no accents, split into words ("c#" and ".net" stay whole). */
export const words = (text: string): string[] =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .match(/\.net|[a-z0-9]+#*/g) ?? [];

// "projets" counts for "projet", and "cherchez" for "cherche" (longer words only,
// so that "ai" or "ou" never match the start of another word).
const sameWord = (typed: string, key: string): boolean =>
  typed === key || typed === `${key}s` || (key.length >= 5 && typed.startsWith(key));

const has = (typed: string[], keyword: string): boolean => {
  const key = words(keyword);
  return key.length > 0 && typed.some((_, i) => key.every((k, j) => i + j < typed.length && sameWord(typed[i + j], k)));
};

export interface Candidate {
  id: string;
  questions: string[];
  keywords: string[];
}

/** Id of the best answer, or null when no keyword is found. First one wins a tie. */
export function bestMatch(text: string, candidates: Candidate[]): string | null {
  const typed = words(text);
  // A ready-made question typed in full always gets its own answer.
  const exact = candidates.find((c) => c.questions.some((q) => words(q).join(' ') === typed.join(' ')));
  if (exact) return exact.id;
  let best: string | null = null;
  let top = 0;
  for (const c of candidates) {
    const score = c.keywords.filter((k) => has(typed, k)).length;
    if (score > top) {
      top = score;
      best = c.id;
    }
  }
  return best;
}
