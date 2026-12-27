<script>
  import { questions, defaults } from '../questions/index.js'
  import { setQuizState } from '../questions/context.js'

  let { onfinish, draft = null, ondraft } = $props()

  // draft: zuletzt gemeldeter Fortschritt (z. B. vom Vorwärts-Button).
  // Bewusst nur als Initialwert – beim Mount ist der Wert immer aktuell.
  // svelte-ignore state_referenced_locally
  let answers = $state({ ...(draft?.answers ?? defaults) })
  // Slider-Fragen haben zwar einen Startwert, zählen aber erst als beantwortet,
  // wenn der Slider bewegt wurde.
  // svelte-ignore state_referenced_locally
  let touched = $state({ ...(draft?.touched ?? {}) })

  setQuizState({ answers, touched })

  // Fortschritt in der App behalten (Draft), damit der Vorwärts-Button
  // ihn wiederherstellen kann.
  $effect(() => {
    ondraft?.({ answers: { ...answers }, touched: { ...touched } })
  })

  function isValid(question) {
    return question.isAnswered(answers, touched)
  }

  // Fortschritt = Anzahl beantworteter Fragen
  const answered = $derived(questions.filter(isValid).length)
  const firstInvalidIdx = $derived(questions.findIndex((question) => !isValid(question)))
  const allAnswered = $derived(firstInvalidIdx === -1)

  // Fokus = die Frage, auf der der Nutzer laut Buttons steht
  let focusIdx = $state(0)

  // Letzter Eingabe-Modus: Karten-Scroll nur bei Tastatur-Navigation (Tab),
  // nicht bei Maus- oder Touch-Klicks (die würden das geklickte Feld wegziehen).
  let keyboardNav = false
  $effect(() => {
    const keydown = () => (keyboardNav = true)
    const pointer = () => (keyboardNav = false)
    window.addEventListener('keydown', keydown)
    window.addEventListener('mousedown', pointer)
    window.addEventListener('touchstart', pointer)
    return () => {
      window.removeEventListener('keydown', keydown)
      window.removeEventListener('mousedown', pointer)
      window.removeEventListener('touchstart', pointer)
    }
  })

  function scrollToCard(n) {
    // Nutzer:innen mit „reduzierte Bewegung" bekommen keinen Smooth-Scroll
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`q-${n}`)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  }

  function go(dir) {
    focusIdx = Math.max(0, Math.min(questions.length - 1, focusIdx + dir))
    scrollToCard(focusIdx)
  }

  function next() {
    if (allAnswered) {
      onfinish({ ...answers })
      return
    }
    if (focusIdx < questions.length - 1) {
      focusIdx += 1
      scrollToCard(focusIdx)
    } else {
      // letzte Karte erreicht, aber es fehlt noch etwas → dorthin springen
      focusIdx = firstInvalidIdx
      scrollToCard(focusIdx)
    }
  }
</script>

<div class="quiz">
  <div class="topbar">
    <div class="progress" role="progressbar" aria-valuenow={answered} aria-valuemin="0" aria-valuemax={questions.length}>
      <div class="fill" style="width: {(answered / questions.length) * 100}%"></div>
    </div>
    <span class="step">{answered}/{questions.length}</span>
  </div>

  {#each questions as q, i (q.id)}
    <!-- Tab-Fokus: die ganze Karte in den Fokus bringen, nicht nur das fokussierte Element -->
    <div class="card" id="q-{i}" onfocusin={() => keyboardNav && scrollToCard(i)}>
      <q.component />
    </div>
  {/each}

  <div class="actionbar">
    <button class="prev" disabled={focusIdx === 0} onclick={() => go(-1)}>← Zurück</button>
    <button class="next" onclick={next}>
      {allAnswered ? 'Zu deinem Profil →' : 'Weiter →'}
    </button>
  </div>
</div>

<style>
  .quiz {
    padding: 1rem 1rem 6.5rem;
    max-width: 30rem;
    margin: 0 auto;
  }
  .topbar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.1rem;
    position: sticky;
    top: 0;
    z-index: 20;
    background: color-mix(in srgb, var(--bg-1) 82%, transparent);
    backdrop-filter: blur(8px);
    padding: 0.65rem 0;
    border-radius: 0 0 var(--radius-md) var(--radius-md);
  }
  .progress {
    flex: 1;
    height: 8px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.12);
    overflow: hidden;
  }
  .fill {
    height: 100%;
    background: var(--accent);
    border-radius: 999px;
    transition: width 0.3s ease;
  }
  .step {
    color: var(--on-bg);
    font-size: 0.85rem;
    font-weight: 600;
    flex-shrink: 0;
  }
  .card {
    background: var(--paper);
    border-radius: var(--radius-lg);
    padding: 1.6rem 1.4rem 1.4rem;
    box-shadow: var(--shadow-card);
    animation: slide-in 0.3s ease;
    margin-bottom: 1.2rem;
  }
  .actionbar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    display: flex;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.8rem max(1rem, calc((100% - 30rem) / 2));
    background: color-mix(in srgb, var(--bg-1) 82%, transparent);
    backdrop-filter: blur(10px);
    border-top: 1px solid var(--line);
  }
  .prev {
    flex-shrink: 0;
    border: 2px solid var(--line);
    background: var(--paper);
    color: var(--ink);
    cursor: pointer;
    font-size: 1rem;
    font-weight: 700;
    padding: 0.9rem 1.2rem;
    border-radius: 999px;
    transition: border-color 0.15s ease, transform 0.15s ease;
  }
  .prev:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  .prev:not(:disabled):hover {
    border-color: var(--accent-2);
    transform: translateY(-1px);
  }
  .next {
    flex: 1;
    max-width: calc(30rem - 7.5rem);
    border: none;
    cursor: pointer;
    background: var(--accent);
    color: #fff;
    font-size: 1.05rem;
    font-weight: 700;
    padding: 0.9rem;
    border-radius: 999px;
    transition: opacity 0.15s ease, transform 0.15s ease;
  }
  .next:hover {
    transform: translateY(-1px);
  }
</style>
