<script>
  import data from './data/projects.json'
  import { computeRanked } from './lib/matching.js'
  import { nearestRegion } from './lib/geo.js'
  import Intro from './components/Intro.svelte'
  import Quiz from './components/Quiz.svelte'
  import ProfileView from './components/ProfileView.svelte'
  import Match from './components/Match.svelte'
  import SvgMorph from './components/SvgMorph.svelte'

  const projects = data.projects
  const SESSION_KEY = 'polylux-match:view'


  /** Gespeichertes Match laden (für Zurück→Weiter und Reload). */
  function loadMatch() {
    try {
      const s = JSON.parse(localStorage.getItem(SESSION_KEY))
      if (s?.answers && Array.isArray(s.slugs)) return s
    } catch { /* defekt → ignorieren */ }
    return null
  }

  /** Gespeicherte Slugs zurück in Projekt-Entries mappen. */
  function toRanked(slugs) {
    return slugs
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((project) => ({ project }))
  }

  const saved = loadMatch()

  let screen = $state('intro')
  let answers = $state(null)
  let ranked = $state([])

  // Screen richtet sich nach dem History-Entry (über Reloads hinweg erhalten);
  // die Match-Daten kommen aus dem Speicher.
  if (history.state?.screen === 'match' && saved) {
    screen = 'match'
    answers = saved.answers
    ranked = toRanked(saved.slugs)
  } else if (history.state?.screen) {
    // Ghost-Entry (z. B. Reload während Quiz oder Profil) → normalisieren
    history.replaceState(null, '')
  }

  // Quiz-Fortschritt für den Vorwärts-Button (nur im RAM, bei Reload weg)
  let quizDraft = $state(null)
  // Stabile Funktion: Quiz liest ondraft in einem $effect – eine
  // Inline-Arrow würde bei jedem App-Update neu angelegt und einen
  // Update-Loop auslösen.
  function updateDraft(d) {
    quizDraft = d
  }


  /** Match sichern, damit Zurück→Weiter und Reload es wiederherstellen. */
  function saveMatch() {
    try {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          screen: 'match',
          answers,
          slugs: ranked.map((e) => e.project.slug),
        })
      )
    } catch { /* Speicher nicht verfügbar – egal */ }
  }

  /** Zurück zur Startseite: View zurücksetzen (Match-Daten und quizDraft
      bleiben für den Vorwärts-Button erhalten). */
  function goIntro() {
    answers = null
    ranked = []
    screen = 'intro'
  }

  // Browser-Zurück/-Weiter: Zielview anhand des History-Entry
  // wiederherstellen.
  window.addEventListener('popstate', (e) => {
    const s = e.state?.screen
    if (s === 'quiz') {
      goIntro()
      screen = 'quiz'
    } else if (s === 'match') {
      const m = loadMatch()
      if (m) {
        answers = m.answers
        ranked = toRanked(m.slugs)
        screen = 'match'
      } else {
        goIntro()
      }
    } else {
      goIntro()
    }
  })

  function start() {
    quizDraft = null
    ranked = []
    screen = 'quiz'
    history.pushState({ screen: 'quiz' }, '')
  }

  /** Alle Quiz-Fragen beantwortet → Profil-View. Quiz-Entry ersetzen,
      damit Zurück direkt zur Startseite führt (wie beim Match). */
  function quizDone(a) {
    answers = a
    screen = 'profile'
    history.replaceState({ screen: 'profile' }, '')
  }

  async function finish(looking) {
    const a = { ...answers, looking }
    answers = a
    const popularity = await loadPopularity()
    ranked = computeRanked(a, projects, popularity)
    screen = 'match'
    // Profil-Entry ersetzen, damit Zurück direkt zur Startseite führt
    history.replaceState({ screen: 'match' }, '')
    saveMatch()
    // gezeigte Matches zählen als vorgeschlagen
    const n = looking === 'poly' ? 3 : 1
    report(a, ranked.slice(0, n).map((e) => e.project.slug))
  }

  /** Seltenheits-Scores vom Server; ohne Server einfach ohne Bonus weitermachen. */
  async function loadPopularity() {
    try {
      return await (await fetch('/api/vorschlaege')).json()
    } catch {
      return {}
    }
  }

  /** Was angezeigt wurde, anonym ans Statistik-File melden (feuer & vergessen). */
  function report(a, slugs) {
    const payload = JSON.stringify({
      slugs,
    })
    fetch('/api/antworten', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {})
  }

  const poly = $derived(answers?.looking === 'poly')
  const entries = $derived(ranked.slice(0, poly ? 3 : 1))
  const current = $derived(entries[0] ?? null)
</script>

<main>
  {#if screen !== 'intro'}
    <header>
      <!-- History-Verhalten exakt wie der Browser-Zurück-Button -->
      <button class="brand" onclick={() => history.back()} aria-label="Zur Startseite">
        <span class="word">POLY</span>
        <span class="heart"><SvgMorph size="1.1rem" mode="heart" /></span>
        <span class="word">DATE</span>
      </button>
    </header>
  {/if}
  {#if screen === 'intro'}
    <Intro onstart={start} projects={projects} />
  {:else if screen === 'quiz'}
    <Quiz onfinish={quizDone} draft={quizDraft} ondraft={updateDraft} />
  {:else if screen === 'profile'}
    <ProfileView {answers} onfinish={finish} />
  {:else if current}
    <Match {entries} />
  {/if}
  <!-- Nur ohne feste Actionbar (Quiz/Profil), die den Footer verdecken würde -->
  {#if screen === 'intro' || screen === 'match'}
    <footer>
      <a href="https://github.com/truprecht/poly-date" target="_blank" rel="noreferrer">GitHub</a>
      <span class="dot" aria-hidden="true">·</span>
      <a href="https://polylux.network/de/impressum" target="_blank" rel="noreferrer">Impressum</a>
      <span class="dot" aria-hidden="true">·</span>
      <a href="https://polylux.network/de/datenschutzerklaerung" target="_blank" rel="noreferrer"
        >Datenschutzerklärung</a
      >
    </footer>
  {/if}
</main>

<style>
  main {
    min-height: 100vh;
    padding-bottom: 2rem;
    display: flex;
    flex-direction: column;
  }
  /* Auf kurzen Screens (Intro) nach unten an die Viewport-Kante schieben,
     auf langen läuft er einfach hinter dem Content her */
  footer {
    margin-top: auto;
    display: flex;
    justify-content: center;
    align-items: baseline;
    gap: 0.55rem;
    padding: 2rem 1rem 0;
    font-size: 0.85rem;
  }
  footer a {
    color: var(--on-bg-soft);
    text-decoration: underline;
    text-underline-offset: 0.18em;
    transition: color 0.12s ease;
  }
  footer a:hover {
    color: var(--accent-2);
  }
  .dot {
    color: var(--line);
  }
  header {
    text-align: center;
    padding: 0.9rem 1rem 0.55rem;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
    border: none;
    background: none;
    padding: 0;
    color: var(--on-bg);
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.12);
    cursor: pointer;
  }
  .brand:hover {
    opacity: 0.85;
  }
  /* letter-spacing hängt auch nach dem letzten Zeichen einen Abstand an –
     wegziehen, damit das Herz equidistant zwischen POLY und DATE liegt */
  .brand .word {
    margin-right: -0.1em;
  }
  /* Y und D haben unterschiedliche Side-Bearings in Lulo Clean One
     (Y ~0.25em rechts, D ~0.06em links) → Herz optisch nach links nicken */
  .brand .heart {
    transform: translateX(-0.1em);
  }
</style>
