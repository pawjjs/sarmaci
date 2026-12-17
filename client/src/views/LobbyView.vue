<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGame } from '../composables/useGame.js'

const route = useRoute()
const router = useRouter()
const { playerName, gameError, startGame } = useGame()

const decks = ref([])
const selectedDeckId = ref(null)

onMounted(async () => {
  if (!playerName.value) {
    router.push('/menu')
    return
  }

  try {
    const res = await fetch('http://localhost:3000/api/decks')
    if (!res.ok) throw new Error('Błąd pobierania talii')
    decks.value = await res.json()
  } catch {
    decks.value = [
      { id: 1, name: 'Talia Czerwona (+1 odrzucenie)' },
      { id: 2, name: 'Talia Niebieska (+1 ręka)' },
      { id: 3, name: 'Talia Żółta (+10$ na start)' }
    ]
  }

  if (decks.value.length > 0 && !selectedDeckId.value) {
    selectedDeckId.value = decks.value[0].id
  }
})

function leaveLobby() {
  router.push('/menu')
}
</script>

<template>
  <section class="lobby-box">
    <header class="lobby-header">
      <h2>Pokój: <span class="code">{{ route.params.code }}</span></h2>
      <button @click="leaveLobby">Opuść pokój</button>
    </header>

    <p v-if="gameError" class="error">{{ gameError }}</p>

    <div class="panel">
      <h3>Gracze w pokoju (1)</h3>
      <ul>
        <li>{{ playerName }} <strong>(Ty)</strong></li>
      </ul>
    </div>

    <div class="panel">
      <label for="deck-select"><strong>Wybierz swoją talię:</strong></label>
      <select id="deck-select" v-model="selectedDeckId">
        <option v-for="deck in decks" :key="deck.id" :value="deck.id">
          {{ deck.name }}
        </option>
      </select>
    </div>

    <button class="start-btn" @click="startGame">Rozpocznij grę</button>
  </section>
</template>