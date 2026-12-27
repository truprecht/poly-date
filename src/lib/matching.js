/**
 * Matching-Logik für Poly Date.
 *
 * Modell: p(V,A|U) ∝ p(A|V) · p(V|U)
 *  - V = Vorschlag (Projekt)
 *  - A = Answers (die gegebenen Antworten)
 *  - U = Umgebung (Server-Stats)
 *
 * Likelihood p(A|V) — Faktorisierung über Fragen:
 *  - Location: log p(loc|V) ≈ { 0 if d < 50, -1 if 50 ≤ d < 120, -2 if d ≥ 120 }, d = distanceKm(userLoc, V.latlng)
 *  - Date: log p(date|V) ≈ |tags(date_answer) ∩ tags(V)|)
 *  - Youth: log p(youth|V) ≈ |tags(youth_answer) ∩ tags(V)|
 *
 * Prior p(V|U):
 *  - negatives Softmax über die suggestion counts (von /api/vorschlaege)
 *  - INVERTIERT für Diversity: selten vorgeschlagen → hoher Prior
 */

import { distanceKm } from './geo.js'

/**
 * Likelihood p(A|V) — Faktorisierung über Fragen.
 */
export function likelihood(answers, project) {
  let logP = 0

  if (answers.location && project.lat != null && project.lng != null) {
    const d = distanceKm(answers.location, { lat: project.lat, lng: project.lng })
    const p = d >= 120 ? -2 : (d >= 50 ? -1 : 0);
    logP += p;
  }

  if (answers.dateTags?.length && project.tags?.length) {
    const common_tags = answers.dateTags.filter((t) => project.tags.includes(t));
    logP += common_tags.length;
  }

  if (answers.youthTags?.length && project.tags?.length) {
    const common_tags = answers.youthTags.filter((t) => project.tags.includes(t));
    logP += common_tags.length;
  }

  return logP
}


export function prior(project, popularity) {
  return popularity[project.slug] ?? 0;
}

export function posterior(answers, project, popularity) {
  return likelihood(answers, project) + Math.log(prior(project, popularity))
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function computeRanked(answers, projects, popularity = {}) {
  const candidates = shuffle(projects.slice())

  return candidates
    .map((project) => ({
      project,
      score: posterior(answers, project, popularity),
    }))
    .sort((a, b) => b.score - a.score)
}
