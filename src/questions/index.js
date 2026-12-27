/**
 * Registrierung der Quiz-Fragen: Reihenfolge, Feldname und Gültigkeitsprüfung.
 * Jede Frage ist eine eigene Komponente, die ihren Zustand über quizState()
 * (siehe context.js) liest und schreibt.
 */
import SelfLoc from './SelfLoc.svelte'
import Income from './Income.svelte'
import Location from './Location.svelte'
import DateQuestion from './Date.svelte'
import Animal from './Animal.svelte'
import Youth from './Youth.svelte'

export const questions = [
  { id: 'self', component: SelfLoc, isAnswered: (a, touched) => !!touched.selfLoc },
  { id: 'income', component: Income, isAnswered: (a, touched) => !!touched.income },
  { id: 'location', component: Location, isAnswered: (a) => a.location != null },
  { id: 'date', component: DateQuestion, isAnswered: (a) => a.date != null },
  { id: 'animal', component: Animal, isAnswered: (a) => a.animal != null },
  { id: 'youth', component: Youth, isAnswered: (a) => a.youth != null },
]

/** Startwerte: Slider mit Voreinstellung, Folgefragen null, Tag-Listen leer. */
export const defaults = {
  selfLoc: 5,
  income: 0,
  location: null,
  date: null,
  dateTags: [],
  animal: null,
  youth: null,
  youthTags: [],
  youthParty: null,
}
