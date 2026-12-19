<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import { useGame } from '../composables/useGame.js'

const router = useRouter()
const { playerName, startGame } = useGame()

const joinCode = ref('')
const error = ref('')

function createLobby(){
  if(!playerName.value){
    error.value = 'najpierw wpisz nick'
    return
  }
  error.value = ''
  const lobbyId = Math.random().toString(36).substring(2, 8).toUpperCase()
  router.push(`lobby/${lobbyId}`)
}

function joinLobby(){
  if(!playerName.value){
    error.value = 'najpierw wpisz nick'
    return
  }
  if(!joinCode.value){
    error.value = 'wpisz id pokoju'
    return
  }
  error.value = ''
  router.push(`/lobby/${joinCode.value.toUpperCase()}`)
}
</script>

<template>
  <section class="menu-box">
        <div class="panel">
          <h3>Twój nick:</h3>
          <input id="nick" v-model.trim="playerName" placeholder="wpisz nick" />
    </div>
    <h2 class="title">Sarmaci - Balatro</h2>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="actions">
      <div class="panel">
        <h3>Nowa gra</h3>
        <button type="button" @click="createLobby">Stwórz pokój</button>
      </div>

      <form class="panel" @submit.prevent="joinLobby">
        <h3>Masz kod?</h3>
        <input v-model.trim="joinCode" placeholder="Kod pokoju" maxlength="8" />
        <button type="submit">Dołącz do pokoju</button>
      </form>
    </div>
  </section>
</template>
<style scoped src="../styles/MainMenuView.css"></style>