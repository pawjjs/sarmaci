import { ref } from 'vue'

const screen = ref('lobby')
const playerName = ref('')
const hand = ref([
  { id: 1, rank: 'A', suit: 'SPA' },
  { id: 2, rank: 'K', suit: 'HRT' },
  { id: 3, rank: 'Q', suit: 'DIA' },
  { id: 4, rank: 'J', suit: 'CLB' },
  { id: 5, rank: '10', suit: 'SPA' }
])
const selectedIds = ref([])
const score = ref(0)

export function useGame() {
  function toggleCard(id) {
    const idx = selectedIds.value.indexOf(id)
    if (idx === -1 && selectedIds.value.length < 5) {
      selectedIds.value.push(id)
    } else if (idx !== -1) {
      selectedIds.value.splice(idx, 1)
    }
  }

  return { screen, playerName, hand, selectedIds, score, toggleCard }
}