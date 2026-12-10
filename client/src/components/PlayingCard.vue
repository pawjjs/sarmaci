<script setup>
defineProps(['card', 'selected'])
const emit = defineEmits(['toggle'])
</script>

<template>
  <div class="card" :class="{ selected }" @click="emit('toggle', card.id)">
    {{ card.rank }} {{ card.suit }}
  </div>
</template>

<style scoped>
.card {
  width: 70px;
  height: 100px;
  border: 2px solid #222;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: #fff;
}
.card.selected {
  transform: translateY(-15px);
  border-color: red;
}
</style>