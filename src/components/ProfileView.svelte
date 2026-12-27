<script>
  import { generateProfile } from '../lib/profile.js'
  import Profile from '../questions/Profile.svelte'

  let { answers, onfinish } = $props()

  const profile = $derived(generateProfile(answers))

  // Nach dem Quiz steht die Seite noch auf der letzten Fragekarte – anspringen
  $effect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  })

  const options = [
    { id: 'eins', label: 'Die eine große Liebe' },
    { id: 'poly', label: "Ich mag's Poly!" },
  ]

  // Wie im Quiz erst per Button bestätigen, nicht schon bei der Auswahl.
  let selected = $state(null)
</script>

<div class="profile-view">
  <div class="card">
    <div class="border">
      <Profile {profile} />
    </div>

    <h2>Wonach suchst du?</h2>
    <div class="spacer"></div>

    <div class="options">
      {#each options as option (option.id)}
        <button class="chip" class:active={selected === option.id} onclick={() => (selected = option.id)}>
          {option.label}
        </button>
      {/each}
    </div>
  </div>
</div>

<div class="actionbar">
  <button class="next" disabled={!selected} onclick={() => onfinish(selected)}>
    Zu deinen Matches →
  </button>
</div>

<style>
  .profile-view {
    max-width: 30rem;
    margin: 0 auto;
    padding: 2.5rem 1rem 6.5rem;
    animation: slide-in 0.45s ease;
  }
  /* Gleiche Optik wie die Quiz-Karten */
  .card {
    background: var(--paper);
    border-radius: var(--radius-lg);
    padding: 1.6rem 1.4rem 1.4rem;
    box-shadow: var(--shadow-card);
  }
  .border {
    margin-bottom: 1.4rem;
    padding-bottom: 1.2rem;
    border-bottom: 2px dashed var(--line);
  }
  /* Gleiche Actionbar wie im Quiz */
  .actionbar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    display: flex;
    justify-content: center;
    padding: 0.8rem max(1rem, calc((100% - 30rem) / 2));
    background: color-mix(in srgb, var(--bg-1) 82%, transparent);
    backdrop-filter: blur(10px);
    border-top: 1px solid var(--line);
  }
  .next {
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
  .next:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .next:not(:disabled):hover {
    transform: translateY(-1px);
  }
</style>
