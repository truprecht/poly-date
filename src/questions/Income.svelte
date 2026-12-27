<script module>
  /**
   * Umrechnung dieser Frage: Slider-Position (0–100) → EUR, als Potenzkurve
   * von EUR_MIN (Skalen-Start) bis EUR_MAX. Wird auch von profile.js benutzt;
   * incomePos ist die Umkehrung für die Label-Positionen.
   */
  const EUR_MIN = 500
  const EUR_MAX = 50000
  const EXP = 3
  export function incomeEur(position) {
    return Math.round(EUR_MIN + (EUR_MAX - EUR_MIN) * (position / 100) ** EXP)
  }
  export function incomePos(eur) {
    return 100 * ((eur - EUR_MIN) / (EUR_MAX - EUR_MIN)) ** (1 / EXP)
  }
</script>

<script>
  import { quizState } from './context.js'
  import { nearestMarker } from './util.js'

  const { answers, touched } = quizState()

  // BTC-EUR-Kurs live laden (Coinbase Spot, kein Key nötig); Fallback, falls offline
  const BTC_FALLBACK = 95000
  let btcEur = $state(null)
  let btcApprox = $state(false)
  $effect(() => {
    fetch('https://api.coinbase.com/v2/prices/BTC-EUR/spot')
      .then((r) => r.json())
      .then((d) => {
        const v = Number(d?.data?.amount)
        if (Number.isFinite(v) && v > 0) btcEur = v
        else throw new Error('kein Kurs')
      })
      .catch(() => {
        btcEur = BTC_FALLBACK
        btcApprox = true
      })
  })

  // Marker über den Betrag definieren, die Position ergibt sich aus der Skala
  const markers = [
    { eur: 563, label: 'Bürgergeld' },
    { eur: 1042, label: 'Ich existiere' },
    { eur: 2409, label: 'Mindestlohn' },
    { eur: 4851, label: 'Antifa-Tarifvertrag' },
    { eur: 18259, label: 'Top 1 %' },
    { eur: 40000, label: 'Ich bin Friedrich Merz' },
  ].map((m) => ({ ...m, at: Math.round(incomePos(m.eur)) }))

  const marker = $derived(nearestMarker(markers, answers.income))

  function btcAt(position) {
    if (btcEur == null) return '…'
    return (incomeEur(position) / btcEur).toLocaleString('de-DE', { maximumFractionDigits: 4 })
  }
</script>

<h2>Wie hoch ist dein monatliches Bruttoeinkommen?</h2>
<div class="spacer"></div>

<div class="slider-wrap">
  <p class="readout">
    {answers.income === 0 ? '≤' : '≈'} {btcAt(answers.income)} ₿ / Monat{btcApprox ? ' (ca.)' : ''}
  </p>
  <input
    type="range"
    min="0"
    max="100"
    bind:value={answers.income}
    oninput={() => (touched.income = true)}
    aria-label="Wie hoch ist dein monatliches Einkommen?"
  />
  <div class="labels" aria-hidden="true">
    <span class="marker" style="left: clamp(3rem, {marker.at}%, calc(100% - 3rem))">
      {marker.label}
    </span>
  </div>
</div>

<style>
  .readout {
    margin-bottom: 0.4rem;
  }
</style>
