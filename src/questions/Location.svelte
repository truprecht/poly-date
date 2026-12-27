<script>
  import { quizState } from './context.js'
  import { BBOX, lngToX, latToY, xyToLatLng, nearestRegion } from '../lib/geo.js'
  import { GERMANY_PATH } from '../data/germany-path.js'
  import { HEART_PATH } from '../components/SvgMorph.svelte'

  const { answers } = quizState()

  // Kartenmitte als Startpunkt für die Tastatur-Bedienung
  const CENTER = { lng: (BBOX.lngMin + BBOX.lngMax) / 2, lat: (BBOX.latMin + BBOX.latMax) / 2 }
  const NUDGE = 12 // SVG-Einheiten pro Pfeiltastendruck

  const regionLabel = $derived(answers.location ? nearestRegion(answers.location).name : null)

  function pickLocation(event) {
    const svg = event.currentTarget.closest('svg')
    const rect = svg.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * BBOX.w
    const y = ((event.clientY - rect.top) / rect.height) * BBOX.h
    answers.location = xyToLatLng(x, y)
  }

  /** Pfeiltasten verschieben den Marker, Enter/Leertaste setzt ihn in die Kartenmitte. */
  function onMapKeydown(event) {
    const deltas = {
      ArrowUp: [0, -NUDGE],
      ArrowDown: [0, NUDGE],
      ArrowLeft: [-NUDGE, 0],
      ArrowRight: [NUDGE, 0],
    }
    if (deltas[event.key]) {
      event.preventDefault()
      const cur = answers.location ?? CENTER
      const x = Math.max(0, Math.min(BBOX.w, lngToX(cur.lng) + deltas[event.key][0]))
      const y = Math.max(0, Math.min(BBOX.h, latToY(cur.lat) + deltas[event.key][1]))
      answers.location = xyToLatLng(x, y)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      answers.location = answers.location ?? CENTER
    }
  }
</script>

<h2>Wo schlägt dein Herz?</h2>
<div class="spacer"></div>

<div class="mapwrap">
  <svg viewBox="0 0 {BBOX.w} {BBOX.h}" role="group" aria-label="Karte von Deutschland">
    <path
      d={GERMANY_PATH}
      class="map-path"
      role="button"
      tabindex="0"
      aria-label="Ort wählen: Klick setzt den Marker, Pfeiltasten verschieben ihn, Enter setzt ihn in die Kartenmitte"
      onclick={pickLocation}
      onkeydown={onMapKeydown}
    />
    {#if answers.location}
      <g transform="translate({lngToX(answers.location.lng)} {latToY(answers.location.lat)})">
        <path class="heart-marker" d={HEART_PATH} />
      </g>
    {/if}
  </svg>
  {#if answers.location}
    <p class="readout">{regionLabel}</p>
  {:else}
    <p class="hint">Klicke auf die Karte, um deinen Ort zu setzen.</p>
  {/if}
</div>

<style>
  .mapwrap {
    text-align: center;
  }
  .map-path {
    fill: var(--paper-soft);
    stroke: var(--accent-2);
    stroke-width: 1.2;
    cursor: crosshair;
  }
  .mapwrap svg {
    display: block;
    width: 100%;
    max-width: 14rem;
    margin: 0 auto;
  }
  .heart-marker {
    fill: var(--accent);
    stroke: #fff;
    stroke-width: 1.5;
    pointer-events: none;
    transform-box: fill-box;
    transform-origin: center;
    animation: heart-beat 1.2s ease-in-out infinite;
  }
  @keyframes heart-beat {
    0%,
    100% {
      transform: scale(1);
    }
    30% {
      transform: scale(1.25);
    }
  }
  .hint {
    margin-top: 0.6rem;
    font-size: 0.85rem;
    color: var(--ink-soft);
  }
  .readout {
    margin-top: 0.6rem;
  }
</style>
