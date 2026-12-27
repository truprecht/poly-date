<script>
  import { quizState } from './context.js'

  const { answers } = quizState()

  const options = [
    { id: 'hundkatze', label: 'Hund, Katze, Maus' },
    { id: 'blahaj', label: 'Blåhaj' },
    { id: 'gaemse', label: 'Gämse' },
    { id: 'taube', label: 'Taube' },
    { id: 'axolotl', label: 'Ambystoma mexicanum' },
  ]
</script>

<h2>Was ist dein Lieblingstier?</h2>
<div class="spacer"></div>

<div class="options">
  {#each options as option (option.id)}
    <button
      class="chip"
      class:active={answers.animal === option.id}
      onclick={() => (answers.animal = option.id)}
    >
      {option.label}
    </button>
  {/each}
</div>
