<script>
  let { project } = $props()
  let imgFailed = $state(false)
  let showSupport = $state(false)

  /** Hostname der Spendenseite, z. B. „boncourage.de". */
  let spendeHost = $derived.by(() => {
    if (!project.spende) return ''
    try {
      return new URL(project.spende).hostname.replace(/^www\./, '')
    } catch {
      return project.spende
    }
  })

  /** Hängt das Pop-up an document.body, damit es über allen Karten liegt. */
  function portal(node) {
    document.body.appendChild(node)
    return {
      destroy() {
        node.remove()
      },
    }
  }
</script>

<svelte:window
  onkeydown={(e) => {
    if (e.key === 'Escape') showSupport = false
  }}
/>

<article class="card">
  {#if !imgFailed && project.image}
    <div class="photo">
      <div class="photo-inner">
        <img
          src={project.image}
          alt="Foto von {project.name}"
          loading="lazy"
          onerror={() => (imgFailed = true)}
        />
        <h3 class="name-container">
          <span class="name">
            {project.name}
          </span>
        </h3>
      </div>
    </div>
  {:else}
    <header>
      <h3>{project.name}</h3>
      <p class="ort">
        {project.ort}
      </p>
    </header>
  {/if}

  <div class="body">
    <p class="bio">{project.bio} <a href="{project.url}">[mehr lesen]</a></p>

    <button class="support-btn" onclick={() => (showSupport = true)}>
      Projekt unterstützen
    </button>
  </div>
</article>

{#if showSupport}
  <div
    class="overlay"
    use:portal
    role="presentation"
    onclick={(e) => {
      if (e.target === e.currentTarget) showSupport = false
    }}
  >
    <div class="modal" role="dialog" aria-modal="true" aria-label="So machst du {project.name} glücklich">
      <button class="close" onclick={() => (showSupport = false)} aria-label="Schließen">×</button>
      <h2 class="modal-title">
        So machst du <span class="proj">{project.name}</span> glücklich
      </h2>
      <ol>
        <li class="sub">Spende an dein Date</li>
        {#if project.spende}
          <li>
            <a href={project.spende} target="_blank" rel="noreferrer">
              {spendeHost}
            </a>
          </li>
        {/if}
        <li>
          <a href="https://polylux.network/de/jetzt-unterstuetzen" target="_blank" rel="noreferrer">
            Fördermitgliedschaft bei Polylux
          </a>
        </li>
        {#if project.links && project.links.length !== 0 }
          <li class="sub">Besuche dein Date</li>
          {#each project.links as item, i (item.url + item.label)}
            <li>
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            </li>
          {/each}
        {/if}
      </ol>
    </div>
  </div>
{/if}

<style>
  .card {
    background: var(--paper);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-card);
  }
  .photo {
    position: relative;
    aspect-ratio: 4 / 3;
    overflow: hidden;
  }
  .photo-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem 1.25rem;
    transition: transform 0.7s ease;
  }
  .card:hover .photo-inner {
    transform: scale(1.05);
  }
  .photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    opacity: 0.9;
    filter: grayscale(1) contrast(1.02);
  }
  .name-container {
    text-align: center;
    padding: 3em;
    margin: 10px;
  }
  .name {
    position: relative;
    z-index: 1;
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 1.7rem;
    line-height: 1.2;
    padding: .5rem .75rem;
    letter-spacing: 0;
    color: var(--ink);
    background: var(--paper);
    text-align: center;
    /* Jede Zeile eines umgebrochenen Namens bekommt ihren eigenen Block */
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
    overflow-wrap: break-word;
    hyphens: auto;
  }
  .body {
    padding: 1.2rem 1.25rem 1.35rem;
  }
  header h3 {
    font-size: 1.35rem;
  }
  .ort {
    color: var(--ink-soft);
    font-size: 0.85rem;
    margin-top: 0.3rem;
  }
  .bio {
    font-size: 0.98rem;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    margin-top: 0.9rem;
    font-size: 0.9rem;
  }
  /* Gleicher Accent-Button wie „Weiter" im Quiz / „Zu deinen Matches" im Profil */
  .support-btn {
    margin-top: 1.1rem;
    width: 100%;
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
  .support-btn:hover {
    transform: translateY(-1px);
  }
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    padding: 1rem;
    background: rgba(24, 5, 35, 0.6);
    backdrop-filter: blur(3px);
  }
  .modal {
    position: relative;
    width: min(26rem, 100%);
    background: var(--paper);
    border: 3px solid var(--accent);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
    padding: 1.5rem 1.4rem 1.4rem;
    animation: pop 0.25s ease;
  }
  @keyframes pop {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  .close {
    position: absolute;
    top: 0.6rem;
    right: 0.6rem;
    width: 2.2rem;
    height: 2.2rem;
    border: none;
    border-radius: 999px;
    background: none;
    color: var(--ink-soft);
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
  }
  .close:hover {
    color: var(--accent);
  }
  /* h2 bekommt Größe/Line-Height global aus app.css (1.45rem).
     Right-Padding: erster Titel-Bruch bleibt vor dem Schließen-Button. */
  .modal-title {
    margin-bottom: 1rem;
    padding-right: 2.4rem;
  }
  .modal-title .proj {
    color: var(--accent-2);
    font-weight: 800;
  }
  .modal .sub {
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--ink-soft);
  }
  .modal ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .modal li + li {
    margin-top: 0.5rem;
  }
  .modal a {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 0.85rem;
    border: 2px solid var(--line);
    border-radius: var(--radius-md);
    color: var(--ink);
    font-weight: 700;
    font-size: 0.95rem;
    transition: border-color 0.15s ease, background 0.15s ease;
    text-decoration: none;
  }
  .modal a:hover {
    border-color: var(--accent);
    background: rgba(238, 49, 134, 0.06);
  }
</style>
