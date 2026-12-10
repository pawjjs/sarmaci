<script setup>
import { useGame } from './composables/useGame.js'
import LobbyView from './components/LobbyView.vue'
import GameView from './components/GameView.vue'

const { screen } = useGame()
</script>

<template>
  <LobbyView v-if="screen === 'lobby'" />
  <GameView v-else-if="screen === 'game'" />
</template>