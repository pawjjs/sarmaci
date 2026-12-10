<script setup>
import { useGame } from '../composables/useGame.js'
import PlayingCard from './PlayingCard.vue'

const { screen, playerName, hand, selectedIds, score, toggleCard } = useGame()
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

    <button @click="screen = 'lobby'">Wyjdź</button>
  </div>
</template>

<style scoped>
.hand {
  display: flex;
  gap: 10px;
  margin: 30px 0;
}
</style>