<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { EasterEgg } from '../../types'

const props = defineProps<{
  egg?: EasterEgg
}>()

interface Bean {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  isLucky: boolean
}

const canvasRef = ref<HTMLCanvasElement>()
const beans = ref<Bean[]>([])
let animationId: number | null = null
let grabbedBean: Bean | null = null
let grabOffsetX = 0
let grabOffsetY = 0

const beanColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
]

const initBeans = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  beans.value = []
  const count = 40
  
  for (let i = 0; i < count; i++) {
    const isLucky = Math.random() < 0.01
    const radius = isLucky ? 20 : 12 + Math.random() * 6
    beans.value.push({
      x: radius + Math.random() * (canvas.width - radius * 2),
      y: radius + Math.random() * (canvas.height - radius * 2),
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius,
      color: isLucky ? '#FFD700' : beanColors[Math.floor(Math.random() * beanColors.length)],
      isLucky
    })
  }
}

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val))

const update = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  beans.value.forEach(bean => {
    if (grabbedBean === bean) return
    
    bean.x += bean.vx
    bean.y += bean.vy
    
    if (bean.x - bean.radius < 0) {
      bean.x = bean.radius
      bean.vx *= -0.95
    } else if (bean.x + bean.radius > canvas.width) {
      bean.x = canvas.width - bean.radius
      bean.vx *= -0.95
    }
    
    if (bean.y - bean.radius < 0) {
      bean.y = bean.radius
      bean.vy *= -0.95
    } else if (bean.y + bean.radius > canvas.height) {
      bean.y = canvas.height - bean.radius
      bean.vy *= -0.95
    }
  })
  
  for (let i = 0; i < beans.value.length; i++) {
    for (let j = i + 1; j < beans.value.length; j++) {
      const a = beans.value[i]
      const b = beans.value[j]
      
      if (grabbedBean === a || grabbedBean === b) continue
      
      const dx = b.x - a.x
      const dy = b.y - a.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      const minDist = a.radius + b.radius
      
      if (dist < minDist && dist > 0) {
        const nx = dx / dist
        const ny = dy / dist
        const overlap = (minDist - dist) / 2
        
        a.x -= nx * overlap
        a.y -= ny * overlap
        b.x += nx * overlap
        b.y += ny * overlap
        
        const dvx = a.vx - b.vx
        const dvy = a.vy - b.vy
        const dvn = dvx * nx + dvy * ny
        
        if (dvn > 0) {
          a.vx -= dvn * nx * 0.5
          a.vy -= dvn * ny * 0.5
          b.vx += dvn * nx * 0.5
          b.vy += dvn * ny * 0.5
        }
      }
    }
  }
}

const draw = () => {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return
  
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  beans.value.forEach(bean => {
    ctx.beginPath()
    ctx.arc(bean.x, bean.y, bean.radius, 0, Math.PI * 2)
    
    if (bean.isLucky) {
      const gradient = ctx.createRadialGradient(
        bean.x - bean.radius * 0.3, bean.y - bean.radius * 0.3, 0,
        bean.x, bean.y, bean.radius
      )
      gradient.addColorStop(0, '#FFF8DC')
      gradient.addColorStop(0.5, '#FFD700')
      gradient.addColorStop(1, '#DAA520')
      ctx.fillStyle = gradient
    } else {
      const gradient = ctx.createRadialGradient(
        bean.x - bean.radius * 0.3, bean.y - bean.radius * 0.3, 0,
        bean.x, bean.y, bean.radius
      )
      gradient.addColorStop(0, lightenColor(bean.color, 30))
      gradient.addColorStop(1, bean.color)
      ctx.fillStyle = gradient
    }
    
    ctx.fill()
    
    ctx.beginPath()
    ctx.arc(bean.x, bean.y, bean.radius, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'
    ctx.lineWidth = 1
    ctx.stroke()
    
    if (bean.isLucky) {
      ctx.fillStyle = '#8B4513'
      ctx.font = `${bean.radius * 0.8}px Arial`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('★', bean.x, bean.y)
    }
  })
}

const lightenColor = (color: string, percent: number): string => {
  const num = parseInt(color.replace('#', ''), 16)
  const amt = Math.round(2.55 * percent)
  const R = clamp((num >> 16) + amt, 0, 255)
  const G = clamp((num >> 8 & 0x00FF) + amt, 0, 255)
  const B = clamp((num & 0x0000FF) + amt, 0, 255)
  return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`
}

const gameLoop = () => {
  update()
  draw()
  animationId = requestAnimationFrame(gameLoop)
}

const getBeanAt = (x: number, y: number): Bean | null => {
  for (let i = beans.value.length - 1; i >= 0; i--) {
    const bean = beans.value[i]
    const dx = x - bean.x
    const dy = y - bean.y
    if (dx * dx + dy * dy <= bean.radius * bean.radius) {
      return bean
    }
  }
  return null
}

const handleMouseDown = (e: MouseEvent) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  const bean = getBeanAt(x, y)
  if (bean) {
    grabbedBean = bean
    grabOffsetX = x - bean.x
    grabOffsetY = y - bean.y
    bean.vx = 0
    bean.vy = 0
  }
}

const handleMouseMove = (e: MouseEvent) => {
  if (!grabbedBean) return
  
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  grabbedBean.x = clamp(x - grabOffsetX, grabbedBean.radius, canvasRef.value!.width - grabbedBean.radius)
  grabbedBean.y = clamp(y - grabOffsetY, grabbedBean.radius, canvasRef.value!.height - grabbedBean.radius)
}

const handleMouseUp = () => {
  if (grabbedBean) {
    const speed = Math.sqrt(grabbedBean.vx ** 2 + grabbedBean.vy ** 2)
    if (speed > 15) {
      const angle = Math.atan2(grabbedBean.vy, grabbedBean.vx)
      grabbedBean.vx = Math.cos(angle) * 15
      grabbedBean.vy = Math.sin(angle) * 15
    }
    grabbedBean = null
  }
}

const handleTouchStart = (e: TouchEvent) => {
  e.preventDefault()
  const touch = e.touches[0]
  handleMouseDown({ clientX: touch.clientX, clientY: touch.clientY } as MouseEvent)
}

const handleTouchMove = (e: TouchEvent) => {
  e.preventDefault()
  const touch = e.touches[0]
  handleMouseMove({ clientX: touch.clientX, clientY: touch.clientY } as MouseEvent)
}

const handleTouchEnd = () => {
  handleMouseUp()
}

onMounted(() => {
  if (canvasRef.value) {
    canvasRef.value.width = window.innerWidth
    canvasRef.value.height = window.innerHeight
    initBeans()
    gameLoop()
  }
  
  window.addEventListener('mouseup', handleMouseUp)
  window.addEventListener('mousemove', handleMouseMove)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('mouseup', handleMouseUp)
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<template>
  <div class="bean-bag">
    <canvas
      ref="canvasRef"
      @mousedown="handleMouseDown"
      @touchstart="handleTouchStart"
      @touchmove="handleTouchMove"
      @touchend="handleTouchEnd"
    />
    <div class="hint">
      <p>拖拽豆子玩耍</p>
      <p class="lucky-hint">金色豆子是小幸运哦！</p>
    </div>
  </div>
</template>

<style scoped>
.bean-bag {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #c5e1a5 0%, #aed581 100%);
  overflow: hidden;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.hint {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  color: #33691e;
  text-shadow: 0 1px 2px rgba(255,255,255,0.5);
}

.hint p {
  margin: 4px 0;
  font-size: 14px;
}

.lucky-hint {
  font-size: 12px;
  opacity: 0.8;
}
</style>
