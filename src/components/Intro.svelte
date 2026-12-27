<script>
  import SvgMorph from './SvgMorph.svelte'
  const taglines = [
    "Lerne heiße politische Orte, Initiativen und Projekte im Osten kennen.",
    "Finde deine Ossi-Seelenverwandtschaft.",
    "Sugar-Wessis welcome.",
    "Lass dich von Projekten im ländlichen Osten vernaschen.",
    "Lust dich zu verlieben?",
    "Dating nicht nur für Tageslichtprojektoren.",
    "Na? Kommst du noch mit auf einen Malzkaffee?",
    "Werde Sugar-Wessi!",
    "Heiße Ossi-Projekte suchen dich."
  ];
  let tagline = $state(taglines[Math.floor(Math.random() * taglines.length)])

  let { onstart, projects } = $props()
</script>

<div class="intro">
  <h1 class="title">
    <span class="word">POLY</span>
    <span class="heart"><SvgMorph size="1.9em" /></span>
    <span class="word">DATE</span>
  </h1>
  <p class="tagline">
    {tagline}
  </p>
  <button class="cta" onclick={onstart}>Lass uns dein Profil erstellen</button>
  <p class="meta">
    {projects.length} Projekte vom <a href="https://polylux.network/de/projekte" target="_blank" rel="noreferrer"
      >Netzwerk Polylux</a
    > warten auf dich.
  </p>
</div>

<style>
  .intro {
    text-align: center;
    padding: 2.5rem 1.25rem 2rem;
  }
  .title {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: nowrap;
    gap: 0.35em;
    font-family: var(--font-title);
    font-size: clamp(2rem, 8vw, 3.2rem);
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--on-bg);
    text-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  }
  /* letter-spacing hängt auch nach dem letzten Zeichen einen Abstand an –
     wegziehen, damit das Herz equidistant zwischen POLY und DATE liegt */
  .title .word {
    margin-right: -0.1em;
  }
  /* Y und D haben unterschiedliche Side-Bearings in Lulo Clean One
     (Y ~0.25em rechts, D ~0.06em links) → Herz optisch nach links nicken */
  .title .heart {
    transform: translateX(-0.1em);
  }
  .tagline {
    max-width: 26em;
    margin: 1rem auto 2rem;
    color: var(--on-bg);
  }
  .cta {
    border: none;
    cursor: pointer;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--paper);
    background: var(--accent);
    padding: 1rem 2.4rem;
    border-radius: 999px;
    box-shadow: var(--shadow-card);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .cta:hover {
    transform: translateY(-2px) scale(1.02);
  }
  .cta:active {
    transform: scale(0.98);
  }
  .meta {
    margin-top: 1.4rem;
    color: var(--on-bg-soft);
  }
  .meta a {
    color: var(--on-bg);
  }
</style>
