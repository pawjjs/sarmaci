<script setup>
import { useGame } from '../composables/useGame.js'
import PlayingCard from './PlayingCard.vue'

const {
  playerName, hand, selectedIds, score, toggleCard,
  deckName, discardsLeft, gameError, discard, leaveGame
} = useGame()
</script>

<template>
  <div>
    <p>Gracz: {{ playerName }} | Punkty: {{ score }}</p>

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

<button
  :disabled="selectedIds.length === 0 || discardsLeft === 0"
  @click="discard"
>
  Wymień
</button>

<button @click="leaveGame">Wyjdź</button>
  </div>
</template>

<style scoped>
.hand {
  display: flex;
  gap: 10px;
  margin: 30px 0;
}
</style>