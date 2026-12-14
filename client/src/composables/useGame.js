import { ref } from 'vue'

const screen = ref('lobby')
const playerName = ref('')
const hand = ref([])
const deckName = ref('')
const discardsLeft = ref(0)
const gameError = ref('')
let socket = null
const selectedIds = ref([])
const score = ref(0)

function leaveGame() {
  const connection = socket
  socket = null
  connection?.close()
  hand.value = []
  selectedIds.value = []
  screen.value = 'lobby'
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
      if (screen.value === 'lobby') leaveGame()
      return
    }

    if (message.type === 'ROUND_STATE') {
      hand.value = message.hand
      deckName.value = message.deckName
      discardsLeft.value = message.discardsLeft
      selectedIds.value = []
      gameError.value = ''
      screen.value = 'game'
    }
  })

  connection.addEventListener('close', () => {
    if (socket !== connection) return
    leaveGame()
    gameError.value = 'Połączenie z serwerem zostało zamknięte.'
  })
}

function discard() {
  if (socket?.readyState !== WebSocket.OPEN || selectedIds.value.length === 0) return

  socket.send(JSON.stringify({
    type: 'ROUND_DISCARD',
    cardIds: selectedIds.value
  }))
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
  screen, playerName, hand, selectedIds, score, toggleCard,
  deckName, discardsLeft, gameError, startGame, discard, leaveGame
}
}