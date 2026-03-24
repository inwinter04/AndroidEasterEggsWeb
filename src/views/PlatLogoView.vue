<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getEasterEggById } from '../data/easterEggs'

const route = useRoute()
const router = useRouter()

const eggId = computed(() => route.params.id as string)
const egg = computed(() => getEasterEggById(eggId.value))

const tapCount = ref(0)
const lastTapTime = ref(0)
const showKAnimation = ref(false)
const toastMessage = ref('')
const showToast = ref(false)

const versionMessages = [
  '4.1 Jelly Bean', '4.2 Jelly Bean', '4.3 Jelly Bean'
]

const handleTap = () => {
  const now = Date.now()
  if (now - lastTapTime.value > 500) {
    tapCount.value = 0
  }
  lastTapTime.value = now
  tapCount.value++
  
  if (egg.value?.id === 'kitkat' && tapCount.value >= 6) {
    showKAnimation.value = true
    setTimeout(() => {
      showKAnimation.value = false
    }, 2000)
    tapCount.value = 0
  }
}

const handleLongPress = () => {
  if (!egg.value) return
  
  if (egg.value.gameComponent) {
    router.push(`/game/${egg.value.id}`)
  } else if (egg.value.interactions.some(i => i.type === 'longpress' && i.action === 'toast')) {
    const interaction = egg.value.interactions.find(i => i.type === 'longpress' && i.action === 'toast')
    if (interaction?.payload) {
      showToastMessage(interaction.payload)
    }
  }
}

const showToastMessage = (msg: string) => {
  if (egg.value?.id === 'jellybean') {
    toastMessage.value = versionMessages[Math.floor(Math.random() * versionMessages.length)]
  } else {
    toastMessage.value = msg
  }
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

let longPressTimer: number | null = null

const onMouseDown = () => {
  longPressTimer = window.setTimeout(() => {
    handleLongPress()
  }, 500)
}

const onMouseUp = () => {
  if (longPressTimer) {
    clearTimeout(longPressTimer)
    longPressTimer = null
  }
  if (!longPressTimer) {
    handleTap()
  }
}

onUnmounted(() => {
  if (longPressTimer) {
    clearTimeout(longPressTimer)
  }
})
</script>

<template>
  <div 
    v-if="egg" 
    class="platlogo"
    :style="{ backgroundColor: egg.color }"
    @mousedown="onMouseDown"
    @mouseup="onMouseUp"
    @touchstart.prevent="onMouseDown"
    @touchend.prevent="onMouseUp"
  >
    <button class="back-btn" :style="{ color: egg.textColor }" @click="router.push('/')">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
      </svg>
    </button>
    
    <div class="logo-container">
      <div class="android-logo" :class="{ 'k-rotate': showKAnimation }">
        <svg viewBox="0 0 24 24" width="120" height="120" :fill="egg.textColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
        <span v-if="egg.id === 'kitkat'" class="k-letter" :class="{ spinning: showKAnimation }">K</span>
      </div>
      
      <h1 class="version-name" :style="{ color: egg.textColor }">{{ egg.name }}</h1>
      <p class="version-code" :style="{ color: egg.textColor }">{{ egg.apiLevel }}</p>
      
      <div class="hint" :style="{ color: egg.textColor }">
        <template v-if="egg.gameComponent">
          <span v-if="egg.id === 'kitkat'">点击 6 次 K 旋转，长按进入甜点柜</span>
          <span v-else-if="egg.id === 'oreo'">点击 5 次后长按进入章鱼水族箱</span>
          <span v-else>长按进入彩蛋</span>
        </template>
        <template v-else>
          长按显示彩蛋
        </template>
      </div>
    </div>
    
    <Transition name="toast">
      <div v-if="showToast" class="toast" :style="{ backgroundColor: egg.textColor }">
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.platlogo {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  user-select: none;
}

.back-btn {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.back-btn:hover {
  transform: scale(1.1);
}

.logo-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.android-logo {
  position: relative;
  transition: transform 0.3s;
}

.android-logo.k-rotate {
  animation: bounce 0.5s ease;
}

.k-letter {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 48px;
  font-weight: bold;
  color: inherit;
  opacity: 0;
  transition: opacity 0.3s;
}

.k-letter.spinning {
  opacity: 1;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.version-name {
  font-size: 32px;
  font-weight: 700;
}

.version-code {
  font-size: 16px;
  opacity: 0.7;
}

.hint {
  margin-top: 24px;
  font-size: 14px;
  opacity: 0.6;
}

.toast {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  padding: 16px 32px;
  border-radius: 8px;
  font-size: 14px;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}
</style>
