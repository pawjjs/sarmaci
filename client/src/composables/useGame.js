import { ref } from 'vue'
import router from '../router/index.js'


const playerName = ref('')
const hand = ref([])
const deckName = ref('')
const discardsLeft = ref(0)
const gameError = ref('')
let socket = null
const selectedIds = ref([])
const score = ref(0)
const playsLeft = ref(0)
const lastPlay = ref(null)
const bestPlay = ref(null)
const finishReason = ref(null)
const moveEndsAt = ref(0)

function leaveGame() {
  const connection = socket
  socket = null
  connection?.close()
  hand.value = []
  selectedIds.value = []

  const code = router.currentRoute.value.params.code
  if(code){
router.push({ name: 'lobby', params: { code } })
  }else{
    router.push({ name: 'menu'})
  }
  
}

function startGame() {
  if (!playerName.value || socket) return

  gameError.value = ''
  const connection = new WebSocket('ws://localhost:3000/ws')
  socket = connection

  connection.addEventListener('open', () => {
    connection.send(JSON.stringify({ type: 'ROUND_START' }))
  })

  connection.addEventListener('message', ({ data }) => {
    if (socket !== connection || data === 'siema') return

    const message = JSON.parse(data)

    if (message.type === 'ERROR') {
      gameError.value = message.message
      if (router.currentRoute.value.name === 'lobby') leaveGame()
      return
    }

    if (message.type === 'ROUND_STATE') {
      hand.value = message.hand
      deckName.value = message.deckName
      discardsLeft.value = message.discardsLeft
      playsLeft.value = message.playsLeft
      score.value = message.score
      lastPlay.value = message.lastPlay
      bestPlay.value = message.bestPlay
      finishReason.value = message.finishReason
      moveEndsAt.value = performance.now() + message.remainingMs
      selectedIds.value = []
      gameError.value = ''

      const code = router.currentRoute.value.params.code || 'd'
      router.push({ name: 'game', params: { code } })
    }
  })

  connection.addEventListener('close', () => {
    if (socket !== connection) return
    leaveGame()
    gameError.value = 'Połączenie z serwerem zostało zamknięte.'
  })
}

function playAgain() {
  if (socket?.readyState !== WebSocket.OPEN)
    return

  gameError.value = ''
  socket.send(JSON.stringify({ type: 'ROUND_START' }))
}

function sendSelection(type) {
  if (socket?.readyState !== WebSocket.OPEN || selectedIds.value.length === 0) return

  socket.send(JSON.stringify({
    type,
    cardIds: selectedIds.value
  }))
}

function play() {
  sendSelection('ROUND_PLAY')
}

function discard() {
  sendSelection('ROUND_DISCARD')
}

export function useGame() {
  function toggleCard(id) {
    const idx = selectedIds.value.indexOf(id)
    if (idx === -1 && selectedIds.value.length < 5) {
      selectedIds.value.push(id)
    } else if (idx !== -1) {
      selectedIds.value.splice(idx, 1)
    }
  }

  return {
    playerName, hand, selectedIds, score, playsLeft, lastPlay, bestPlay, finishReason, moveEndsAt,
    toggleCard, deckName, discardsLeft, gameError, startGame, play, playAgain, discard, leaveGame
  }
}