<script>
  import { quizState } from './context.js'

  const { answers } = quizState()

  const options = [
    { id: 'cyber', label: 'Ich habe den Verkehr meiner Eltern gesnifft', tags: ['bildung'] },
    { id: 'castor', label: 'Ich habe beim Castor geschottert', tags: ['umwelt', 'antifa'] },
    { id: 'az', label: 'Ich habe Barschichten im AZ geschoben', tags: ['soziales', 'kultur'] },
    { id: 'geklebt', label: 'Ich habe auf einer Straßenkreuzung geklebt', tags: ['umwelt'] },
    { id: 'demo', label: 'Ich habe auf (fast) jeder Demo gegen Rechts demonstriert', tags: ['antifa'] },
    { id: 'partei', label: 'Ich habe mich mit der Parteijugend gegen den Rechtsruck empört', tags: ['bildung'] },
  ]
  const parties = [
    { id: 'linksjugend', label: 'Linksjugend' },
    { id: 'jusos', label: 'JuSos' },
    { id: 'gruene', label: 'Grüne Jugend' },
    { id: 'piraten', label: 'Piranhas' },
    { id: 'julis', label: 'JuLi' },
    { id: 'ju', label: 'Junge Union' },
    { id: 'andere', label: 'Nein, etwas ganz anderes' },
  ]

  function pick(option) {
    answers.youth = option.id
    answers.youthTags = option.tags ?? []
  }

  let party_layer_2 = $state(false)
  let party_layer_3 = $state(false)
</script>

<h2>Wie hast du deine Jugend verbracht?</h2>
<div class="spacer"></div>

<div class="options">
  {#each options as option (option.id)}
    <button class="chip" class:active={answers.youth === option.id} onclick={() => pick(option)}>
      {option.label}
    </button>
  {/each}
</div>

{#if answers.youth === 'partei'}
  <p class="sub-title">Welche denn?</p>
  <div class="options sub">
    {#each parties.slice(0, -3) as option (option.id)}
      <button
        class="chip"
        class:active={answers.youthParty === option.id}
        onclick={() => (answers.youthParty = option.id, party_layer_2 = false, party_layer_3 = false)}
      >
        {option.label}
      </button>
    {/each}
    <button class="chip" class:active={party_layer_2} onclick={() => (party_layer_2 = true, party_layer_3 = false, answers.youthParty = null)}>
      Etwas anders
    </button>
  </div>

  {#if party_layer_2}
    <p class="sub-title">Oh, etwa…</p>
    <div class="options sub">
      <button
        class="chip"
        class:active={answers.youthParty === parties.at(-3).id}
        onclick={() => (answers.youthParty = parties.at(-3).id, party_layer_3 = false)}
      >
        {parties.at(-3).label}
      </button>
      <button class="chip" class:active={party_layer_3} onclick={() => (party_layer_3 = true, answers.youthParty = null)}>
        Nein, etwas anders
      </button>
    </div>
    {#if party_layer_3}
      <p class="sub-title">Doch nicht etwa…</p>
      <div class="options sub">
        <button
          class="chip"
          class:active={answers.youthParty === parties.at(-2).id}
          onclick={() => (answers.youthParty = parties.at(-2).id)}
        >
          {parties.at(-2).label}
        </button>
        <button
          class="chip"
          class:active={answers.youthParty === parties.at(-1).id}
          onclick={() => (answers.youthParty = parties.at(-1).id)}
        >
          {parties.at(-1).label}
        </button>
      </div>
    {/if}
  {/if}
{/if}

<style>
  .sub-title {
    margin-top: 1.1rem;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--ink-soft);
  }
  .options.sub {
    margin-top: 0.55rem;
    padding-left: 0.9rem;
  }
</style>
