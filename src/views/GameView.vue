<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getEasterEggById } from '../data/easterEggs'
import BeanBagGame from './games/BeanBagGame.vue'
import DessertCase from './games/DessertCase.vue'
import LLandGame from './games/LLandGame.vue'
import OcquariumGame from './games/OcquariumGame.vue'
import NekoLand from './games/NekoLand.vue'
import PiePaint from './games/PiePaint.vue'

const route = useRoute()
const router = useRouter()

const eggId = computed(() => route.params.id as string)
const egg = computed(() => getEasterEggById(eggId.value))

const gameComponent = computed(() => {
  switch (egg.value?.gameComponent) {
    case 'BeanBagGame': return BeanBagGame
    case 'DessertCase': return DessertCase
    case 'LLandGame': return LLandGame
    case 'OcquariumGame': return OcquariumGame
    case 'NekoLand': return NekoLand
    case 'PiePaint': return PiePaint
    default: return null
  }
})
</script>

<template>
  <div class="game-view">
    <button class="back-btn" @click="router.push(`/egg/${eggId}`)">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
      </svg>
      返回
    </button>
    
    <component 
      v-if="gameComponent" 
      :is="gameComponent" 
      :egg="egg"
    />
    
    <div v-else class="no-game">
      <p>该版本暂无游戏实现</p>
      <button @click="router.push(`/egg/${eggId}`)">返回</button>
    </div>
  </div>
</template>

<style scoped>
.game-view {
  min-height: 100vh;
  position: relative;
}

.back-btn {
  position: fixed;
  top: 16px;
  left: 16px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 24px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 14px;
  backdrop-filter: blur(10px);
  transition: background 0.2s;
}

.back-btn:hover {
  background: rgba(0, 0, 0, 0.7);
}

.no-game {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 16px;
  color: white;
}

.no-game button {
  padding: 12px 24px;
  border-radius: 8px;
  background: #4CAF50;
  color: white;
}
</style>
