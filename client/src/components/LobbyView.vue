<script setup>
import { useGame } from '../composables/useGame.js'

const { screen, playerName } = useGame()

function startGame() {
  if (!playerName.value) return
  screen.value = 'game'
}
</script>

<template>
  <form @submit.prevent="startGame">
    <h2>Sarmaci - Balatro</h2>
    <input v-model.trim="playerName" placeholder="Twój nick" required />
    <button type="submit">Wejdź do gry</button>
  </form>
</template>