<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { EasterEgg } from '../../types'

defineProps<{
  egg?: EasterEgg
}>()

const canvasRef = ref<HTMLCanvasElement>()
const isDrawing = ref(false)
const currentColor = ref('#FF6B6B')
const lineWidth = ref(5)

const colors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#000000', '#FFFFFF', '#FF5722', '#795548', '#607D8B'
]

let lastX = 0
let lastY = 0

const getPosition = (e: MouseEvent | TouchEvent) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return { x: 0, y: 0 }
  
  if ('touches' in e) {
    return {
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top
    }
  }
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  }
}

const startDrawing = (e: MouseEvent | TouchEvent) => {
  isDrawing.value = true
  const pos = getPosition(e)
  lastX = pos.x
  lastY = pos.y
}

const draw = (e: MouseEvent | TouchEvent) => {
  if (!isDrawing.value) return
  
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return
  
  const pos = getPosition(e)
  
  ctx.strokeStyle = currentColor.value
  ctx.lineWidth = lineWidth.value
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  
  ctx.beginPath()
  ctx.moveTo(lastX, lastY)
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  
  lastX = pos.x
  lastY = pos.y
}

const stopDrawing = () => {
  isDrawing.value = false
}

const clearCanvas = () => {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return
  ctx.clearRect(0, 0, canvas.width, canvas.height)
}

onMounted(() => {
  if (canvasRef.value) {
    canvasRef.value.width = window.innerWidth
    canvasRef.value.height = window.innerHeight - 150
  }
})
</script>

<template>
  <div class="pie-paint">
    <canvas
      ref="canvasRef"
      @mousedown="startDrawing"
      @mousemove="draw"
      @mouseup="stopDrawing"
      @mouseleave="stopDrawing"
      @touchstart.prevent="startDrawing"
      @touchmove.prevent="draw"
      @touchend="stopDrawing"
    />
    
    <div class="toolbar">
      <div class="color-palette">
        <button
          v-for="color in colors"
          :key="color"
          class="color-btn"
          :class="{ active: currentColor === color }"
          :style="{ backgroundColor: color }"
          @click="currentColor = color"
        />
      </div>
      
      <div class="actions">
        <button class="clear-btn" @click="clearCanvas">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
          </svg>
          清除
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pie-paint {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 60px);
  background: #f8bbd0;
}

canvas {
  flex: 1;
  background: white;
  cursor: crosshair;
  touch-action: none;
}

.toolbar {
  background: rgba(255, 255, 255, 0.95);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  backdrop-filter: blur(10px);
}

.color-palette {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.color-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}

.color-btn:hover {
  transform: scale(1.1);
}

.color-btn.active {
  border-color: #333;
  transform: scale(1.15);
}

.actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.clear-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 20px;
  background: #f8bbd0;
  color: #880e4f;
  font-size: 14px;
  transition: background 0.2s;
}

.clear-btn:hover {
  background: #f48fb1;
}
</style>
