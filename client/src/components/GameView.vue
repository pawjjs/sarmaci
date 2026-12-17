<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useGame } from '../composables/useGame.js'
import PlayingCard from './PlayingCard.vue'

const {
  playerName, hand, selectedIds, score, playsLeft, lastPlay, bestPlay, finishReason, moveEndsAt,
  toggleCard, deckName, discardsLeft, gameError, play, playAgain, discard, leaveGame,jokers
} = useGame()

const now = ref(performance.now())
let clock

function updateClock() {
  now.value = performance.now()
}

watch(moveEndsAt, updateClock)
watch(finishReason, reason => {
  if (reason) clearInterval(clock)
})
onMounted(() => { clock = setInterval(updateClock, 200) })
onUnmounted(() => clearInterval(clock))

const secondsLeft = computed(() => Math.max(0, Math.ceil((moveEndsAt.value - now.value) / 1000)))
const timeLeft = computed(() => {
  const minutes = String(Math.floor(secondsLeft.value / 60)).padStart(2, '0')
  const seconds = String(secondsLeft.value % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
})
const canMove = computed(() => selectedIds.value.length > 0 && secondsLeft.value > 0)
</script>

<template>
  <div>
    <div v-if="finishReason">
      <h2>Koniec rundy</h2>
      <p v-if="finishReason === 'timeout'">Upłynął czas na zagranie.</p>
      <p v-else>Wykorzystano wszystkie zagrania.</p>
      <p>Wynik rundy: <strong>{{ score }} pkt</strong></p>
      <p v-if="bestPlay">
        Najlepsze zagranie: <strong>{{  bestPlay.name }}</strong>
        ({{ bestPlay.points }} pkt)
      </p>
      <button @click="playAgain">Zagraj ponownie</button>
      <button @click="leaveGame">Wróć do lobby</button>
    </div>

    <div v-else>
      <p>Gracz: {{ playerName }} | Punkty: {{ score }}</p>
      <p>Czas na zagranie: <strong>{{ timeLeft }}</strong> | Pozostałe zagrania: {{ playsLeft }}</p>
      <p v-if="lastPlay">Ostatnie zagranie: {{ lastPlay.name }} (+{{ lastPlay.points }} pkt)</p>
      <p>Jokery: {{ jokers.join(', ') }}</p>
      <p v-if="lastPlay">({{ lastPlay.chips }} żetonów × {{ lastPlay.mult }} mnożnik)</p>

      <div class="hand">
        <PlayingCard
          v-for="card in hand"
          :key="card.id"
          :card="card"
          :selected="selectedIds.includes(card.id)"
          @toggle="toggleCard"
        />
      </div>

      <p>Talia: {{ deckName }} | Pozostałe wymiany: {{ discardsLeft }}</p>
      <p v-if="gameError">{{ gameError }}</p>

      <button :disabled="!canMove" @click="play">Zagraj</button>
      <button :disabled="!canMove || discardsLeft === 0" @click="discard">Wymień</button>
      <button @click="leaveGame">Wyjdź</button>
    </div>
  </div>
</template>

<style scoped>
.hand {
  display: flex;
  gap: 10px;
  margin: 30px 0;
}
</style>