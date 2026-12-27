<script>
  let { profile } = $props()
</script>

<div>
  <p class="kicker">Dein Dating-Profil</p>
  <h1>{profile.label}</h1>

  <p class="bio">{profile.bio}</p>
</div>

<style>
  .kicker {
    text-align: center;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--ink-soft);
  }
  h1 {
    text-align: center;
    color: var(--accent-2);
    font-size: clamp(1.9rem, 7vw, 2.6rem);
    margin: 0.3rem 0 1.1rem;
  }
</style>
