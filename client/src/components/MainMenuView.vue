<script setup>
import { onMounted } from 'vue'
import { useGame } from '../composables/useGame.js'

const { screen, playerName, room, decks, selectedDeckId } = useGame()

onMounted(async () => {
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
  room.value = null
  screen.value = 'menu'
}

function startGame() {
  screen.value = 'game'
}
</script>

<template>
  <section class="lobby-box" v-if="room">
    <header class="lobby-header">
      <h2>Pokój: <span class="code">{{ room.code }}</span></h2>
      <button @click="leaveLobby">Opuść pokój</button>
    </header>

    <div class="panel">
      <h3>Gracze w pokoju ({{ room.players.length }})</h3>
      <ul>
        <li v-for="player in room.players" :key="player">
          {{ player }} <strong v-if="player === playerName">(Ty)</strong>
        </li>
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

<style scoped>
.lobby-box {
  max-width: 500px;
  margin: 40px auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.lobby-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.code {
  background: #eee;
  padding: 4px 10px;
  border-radius: 6px;
  letter-spacing: 2px;
}
.panel {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.start-btn {
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}
</style>