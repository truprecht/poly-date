<script>
  import { quizState } from './context.js'

  const { answers } = quizState()

  const options = [
    { id: 'punkrock', label: 'Punkrock-Konzert im AZ-Keller', tags: ['musik', 'antifa'] },
    { id: 'kunst', label: 'Feministische Ausstellung im Kunstatelier', tags: ['feminismus', 'kultur'] },
    { id: 'skat', label: 'Skatabend im Nachbarschaftscafé', tags: ['soziales'] },
    { id: 'kuefa', label: 'Candlelight-Küfa', tags: ['soziales', 'antifa'] },
    { id: 'blind', label: 'Klandestines Blind-Date (Ort auf Anfrage)', tags: ['antifa'] },
    { id: 'kino', label: 'Draußenkino im alten Fabrikgelände', tags: ['soziales', 'kultur'] },
    { id: 'anderes', label: 'Etwas ganz anderes', tags: [] },
  ]

  function pick(option) {
    answers.date = option.id
    answers.dateTags = option.tags ?? []
  }
</script>

<h2>Was ist dein perfektes Date an einem Samstag-Abend?</h2>
<div class="spacer"></div>

<div class="options">
  {#each options as option (option.id)}
    <button class="chip" class:active={answers.date === option.id} onclick={() => pick(option)}>
      {option.label}
    </button>
  {/each}
</div>
