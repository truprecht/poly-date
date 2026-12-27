import { getContext, setContext } from 'svelte'

const KEY = Symbol('quiz-state')

/**
 * Wird von Quiz.svelte gesetzt und von jeder Frage gelesen:
 * `answers` (alle Antworten) und `touched` (ob ein Slider schon bewegt wurde).
 */
export function setQuizState(state) {
  setContext(KEY, state)
}

export function quizState() {
  return getContext(KEY)
}
