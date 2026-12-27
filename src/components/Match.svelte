<script>
  import ProjectCard from './ProjectCard.svelte'
  import { HEART_PATH } from './SvgMorph.svelte'
  let { entries = [] } = $props()

  // Nach dem Quiz steht die Seite noch auf der letzten Fragekarte – anspringen
  $effect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  })

  const hearts = $derived(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 4 + ((i * 61) % 92),
      delay: (i % 7) * 0.9,
      duration: 7 + ((i * 13) % 5),
      size: 1.1 + (i % 3) * 0.4,
    }))
  )
</script>

<div class="match">
  <div class="hearts" aria-hidden="true">
    {#each hearts as h (h.id)}
      <span
        class="heart"
        style="left: {h.left}%; animation-delay: {h.delay}s; animation-duration: {h.duration}s"
      >
        <svg viewBox="-7 -7 14 12" style="width:{h.size}rem;height:{h.size * 0.85}rem">
          <path d={HEART_PATH} />
        </svg>
      </span>
    {/each}
  </div>

  <p class="headline">Deine Ossi-Seelenverwandtschaft</p>
  {#each entries as e (e.project.slug)}
    <div class="poly-item">
      <ProjectCard project={e.project} />
    </div>
  {/each}

  <footer class="source">
    Projektdaten: <a href="https://polylux.network/de/projekte" target="_blank" rel="noreferrer"
      >polylux.network</a
    > – Unterstützung ermöglicht Fördermitgliedschaften und Projektförderung im Osten.
  </footer>
</div>

<style>
  .match {
    position: relative;
    max-width: 30rem;
    margin: 0 auto;
    padding: 1.4rem 1rem 2.2rem;
  }
  .match > :global(*) {
    position: relative;
    z-index: 1;
  }
  .heart {
    position: absolute;
    bottom: -3rem;
    opacity: 0;
    animation: float-up linear infinite;
  }
  .heart path {
    fill: var(--accent);
  }
  @keyframes float-up {
    0% {
      transform: translateY(0) rotate(-8deg);
      opacity: 0;
    }
    10% {
      opacity: 0.9;
    }
    90% {
      opacity: 0.7;
    }
    100% {
      transform: translateY(-110vh) rotate(10deg);
      opacity: 0;
    }
  }
  .headline {
    text-align: center;
    color: var(--on-bg);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-size: 0.85rem;
    margin-bottom: 0.2rem;
  }
  .poly-item {
    position: relative;
    margin-bottom: 0.9rem;
  }
  .source {
    margin-top: 2rem;
    font-size: 0.78rem;
    color: var(--on-bg-soft);
    text-align: center;
  }
  .source a {
    color: var(--on-bg);
  }
</style>
