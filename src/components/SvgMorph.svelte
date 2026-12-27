<script module>
  /** Kleines Herz (bbox x −6…6, y −6…4), u. a. für Karten-Marker und Fallbacks. */
  export const HEART_PATH =
    'M 0 4 C -1 1.5 -6 0.5 -6 -2.5 C -6 -5 -4 -6 -2.2 -6 C -1 -6 -0.2 -5.2 0 -4 C 0.2 -5.2 1 -6 2.2 -6 C 4 -6 6 -5 6 -2.5 C 6 0.5 1 1.5 0 4 Z'
</script>

<script>
  let { size = '8.5rem', mode = 'animate' } = $props()
  /**
   * Läuft einmal in zwei Teilen:
   *   1. Drehung: nach rechts gekipptes Dreieck rotiert weiter, bis die Spitze nach unten zeigt
   *   2. Gestaltwandel: Dreieck morpht ohne Drehung zum Herz
   * Trick: beide Formen werden parametrisch aus N Punkten berechnet,
   * dadurch morpht die Interpolation sauber ohne Pfad-Struktur-Anpassung.
   */
  const N = 90
  const TAU = Math.PI * 2

  function heart(t) {
    const x = 16 * Math.sin(t) ** 3
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    // -2.4: die Herz-BBox liegt 2.4 Einheiten unter der viewBox-Mitte → optisch ausrichten
    return [x, -y * 0.95 - 2.4]
  }

  // Gleichwinkliges Dreieck: 3 Ecken am Umkreis, gedreht um `rot`
  const START_ROT = Math.PI / 2 // Spitze zeigt nach rechts („nach rechts gekippt“)
  const END_ROT = Math.PI // Ziel der Drehung: Spitze zeigt nach unten
  const R = 14
  const BASE_ANGLES = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6] // aufrecht: Spitze oben

  function triangle(t, rot) {
    const verts = BASE_ANGLES.map((a) => a + rot).map((a) => [R * Math.cos(a), R * Math.sin(a)])
    // Ecke 0 (Spitze) liegt bei t = π, damit sie in die Herz-Spitze morpht
    const u = (((t - Math.PI) % TAU) + TAU) % TAU
    const k = Math.floor((u / TAU) * 3)
    const f = (u / TAU) * 3 - k
    const a = verts[k]
    const b = verts[(k + 1) % 3]
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  }

  function toPoints(morph, rot) {
    const pts = []
    for (let i = 0; i < N; i++) {
      const t = (i / N) * TAU
      const a = triangle(t, rot)
      const b = heart(t)
      pts.push(`${(a[0] + (b[0] - a[0]) * morph).toFixed(1)},${(a[1] + (b[1] - a[1]) * morph).toFixed(1)}`)
    }
    return pts.join(' ')
  }

  let points = $state(toPoints(0, START_ROT))
  let done = $state(false) // Animation fertig → Herz schlägt periodisch

  $effect(() => {
    if (mode === 'heart') {
      // Statisches Herz (Endzustand), schlägt per CSS-Animation
      points = toPoints(1, END_ROT)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      points = toPoints(1, END_ROT)
      done = true
      return
    }
    const START_DELAY = 800 // kurze Wartezeit, bevor die Animation anläuft
    const ROT_DUR = 1000 // Teil 1: Drehung
    const MORPH_DUR = 1800 // Teil 2: Gestaltwandel Dreieck → Herz
    const TOTAL = ROT_DUR + MORPH_DUR
    let raf
    const start = performance.now() + START_DELAY
    const tick = (now) => {
      const t = Math.min(TOTAL, Math.max(0, now - start))
      const rot = START_ROT + ease(Math.min(1, t / ROT_DUR)) * (END_ROT - START_ROT)
      const morph = ease(Math.max(0, Math.min(1, (t - ROT_DUR) / MORPH_DUR)))
      points = toPoints(morph, rot)
      if (t < TOTAL) {
        raf = requestAnimationFrame(tick)
      } else {
        done = true
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  })

  function ease(p) {
    return p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2 // easeInOutCubic
  }
</script>

<svg
  class="morph"
  style="width:{size};height:{size}"
  viewBox="-20 -20 40 40"
  role="img"
  aria-label="Nach rechts gekipptes Dreieck, das mit der Spitze nach unten dreht und sich in ein Herz verwandelt"
>
  <polygon class="heart" class:beating={mode === 'heart' || done} {points} />
</svg>

<style>
  .morph {
    display: inline-block;
    vertical-align: -0.18em;
  }
  .heart {
    fill: var(--accent);
  }
  .beating {
    transform-box: fill-box;
    transform-origin: center;
    animation: beat 3s ease-in-out infinite;
  }
  @keyframes beat {
    0%,
    20%,
    100% {
      transform: scale(1);
    }
    6% {
      transform: scale(1.18);
    }
    12% {
      transform: scale(1.08);
    }
    15% {
      transform: scale(1.14);
    }
  }
</style>
