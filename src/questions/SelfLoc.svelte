<script>
  import overheadSvg from '../../resources/overhead.svg'
  import polyluxSvg from '../../resources/polylux.svg'
  import { quizState } from './context.js'
  import { nearestMarker } from './util.js'

  const { answers, touched } = quizState()

  const markers = [
    { at: 10, label: 'Overheadprojektor' },
    { at: 90, label: 'Polylux' },
  ]

  const marker = $derived(nearestMarker(markers, answers.selfLoc))
</script>

<h2>Wo verortest du dich auf einer Skala zwischen Overheadprojektor und Polylux?</h2>
<div class="spacer"></div>

<div class="slider-wrap">
  <div class="fig" aria-hidden="true">
    <img src={overheadSvg} alt="" style="opacity: {1 - answers.selfLoc / 100}" />
    <img class="overlay" src={polyluxSvg} alt="" style="opacity: {answers.selfLoc / 100}" />
  </div>
  <input
    type="range"
    min="0"
    max="100"
    bind:value={answers.selfLoc}
    oninput={() => (touched.selfLoc = true)}
    aria-label="Wo verortest du dich?"
  />
  <div class="labels" aria-hidden="true">
    <span class="marker" style="left: clamp(3rem, {marker.at}%, calc(100% - 3rem))">
      {marker.label}
    </span>
  </div>
</div>

<style>
  .fig {
    position: relative;
    width: 6.5rem;
    height: 11.5rem;
    margin: 0 auto 0.8rem;
  }
  .fig img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
</style>
