<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { EasterEgg } from '../../types'

defineProps<{
  egg?: EasterEgg
}>()

interface Link {
  x: number
  y: number
  vx: number
  vy: number
  angle: number
  angularVel: number
  length: number
}

const canvasRef = ref<HTMLCanvasElement>()
let animationId: number | null = null

const octopus = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
  size: 80,
  color: '#FF6B6B',
  blinkTimer: 0,
  isBlinking: false
}

const links: Link[][] = []
const numLinks = 8
const linkSegments = 3
const segmentLength = 20

let isDragging = false
let dragOffsetX = 0
let dragOffsetY = 0

const initOctopus = (canvas: HTMLCanvasElement) => {
  octopus.x = canvas.width / 2
  octopus.y = canvas.height / 2
  octopus.targetX = octopus.x
  octopus.targetY = octopus.y
  
  links.length = 0
  for (let i = 0; i < numLinks; i++) {
    const angle = (i / numLinks) * Math.PI * 2
    const link: Link[] = []
    for (let j = 0; j < linkSegments; j++) {
      link.push({
        x: octopus.x + Math.cos(angle) * (octopus.size + j * segmentLength),
        y: octopus.y + Math.sin(angle) * (octopus.size + j * segmentLength),
        vx: 0,
        vy: 0,
        angle,
        angularVel: 0,
        length: segmentLength
      })
    }
    links.push(link)
  }
}

const update = (canvas: HTMLCanvasElement) => {
  if (!isDragging) {
    octopus.x += (octopus.targetX - octopus.x) * 0.02
    octopus.y += (octopus.targetY - octopus.y) * 0.02
    
    octopus.targetX += (Math.random() - 0.5) * 2
    octopus.targetY += (Math.random() - 0.5) * 2
    
    octopus.targetX = Math.max(octopus.size, Math.min(canvas.width - octopus.size, octopus.targetX))
    octopus.targetY = Math.max(octopus.size, Math.min(canvas.height - octopus.size, octopus.targetY))
  }
  
  octopus.blinkTimer++
  if (octopus.blinkTimer > 180 && !octopus.isBlinking) {
    if (Math.random() < 0.02) {
      octopus.isBlinking = true
      setTimeout(() => {
        octopus.isBlinking = false
        octopus.blinkTimer = 0
      }, 150)
    }
  }
  
  links.forEach((link, i) => {
    const baseAngle = (i / numLinks) * Math.PI * 2
    
    link[0].x = octopus.x + Math.cos(baseAngle) * octopus.size * 0.5
    link[0].y = octopus.y + Math.sin(baseAngle) * octopus.size * 0.5
    
    for (let j = 1; j < link.length; j++) {
      const prev = link[j - 1]
      const curr = link[j]
      
      const dx = curr.x - prev.x
      const dy = curr.y - prev.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      
      if (dist > curr.length) {
        const ratio = curr.length / dist
        curr.x = prev.x + dx * ratio
        curr.y = prev.y + dy * ratio
      }
      
      curr.vx *= 0.95
      curr.vy *= 0.95
      curr.vy += 0.1
      
      const targetAngle = Math.atan2(curr.y - prev.y, curr.x - prev.x)
      let angleDiff = targetAngle - curr.angle
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2
      
      curr.angularVel += angleDiff * 0.1
      curr.angularVel *= 0.9
      curr.angle += curr.angularVel
    }
    
    const lastSeg = link[link.length - 1]
    const lastAngle = lastSeg.angle + Math.PI
    lastSeg.x += Math.cos(lastAngle) * lastSeg.length * 0.1
    lastSeg.y += Math.sin(lastAngle) * lastSeg.length * 0.1
    lastSeg.y += 0.2
  })
}

const drawOctagon = (ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) => {
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 - Math.PI / 8
    const x = cx + Math.cos(angle) * radius
    const y = cy + Math.sin(angle) * radius
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
}

const draw = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
  gradient.addColorStop(0, '#1a1a2e')
  gradient.addColorStop(1, '#16213e')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
  ctx.lineWidth = 1
  drawOctagon(ctx, canvas.width / 2, canvas.height / 2, 200)
  drawOctagon(ctx, canvas.width / 2, canvas.height / 2, 250)
  drawOctagon(ctx, canvas.width / 2, canvas.height / 2, 300)
  
  links.forEach((link, i) => {
    const baseAngle = (i / numLinks) * Math.PI * 2
    const gradient = ctx.createLinearGradient(
      octopus.x, octopus.y,
      octopus.x + Math.cos(baseAngle) * 100, octopus.y + Math.sin(baseAngle) * 100
    )
    gradient.addColorStop(0, octopus.color)
    gradient.addColorStop(1, '#FF8E8E')
    
    ctx.strokeStyle = gradient
    ctx.lineWidth = 8
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    
    ctx.beginPath()
    ctx.moveTo(link[0].x, link[0].y)
    for (let j = 1; j < link.length; j++) {
      ctx.lineTo(link[j].x, link[j].y)
    }
    ctx.stroke()
    
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(link[link.length - 1].x, link[link.length - 1].y, 5, 0, Math.PI * 2)
    ctx.fill()
  })
  
  const bodyGradient = ctx.createRadialGradient(
    octopus.x - 20, octopus.y - 20, 0,
    octopus.x, octopus.y, octopus.size
  )
  bodyGradient.addColorStop(0, '#FF8E8E')
  bodyGradient.addColorStop(1, octopus.color)
  ctx.fillStyle = bodyGradient
  
  ctx.beginPath()
  ctx.arc(octopus.x, octopus.y, octopus.size, 0, Math.PI * 2)
  ctx.fill()
  
  ctx.fillStyle = '#fff'
  const eyeY = octopus.y - 10
  const eyeRadius = 20
  ctx.beginPath()
  ctx.ellipse(octopus.x - 25, eyeY, eyeRadius, octopus.isBlinking ? 2 : eyeRadius, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(octopus.x + 25, eyeY, eyeRadius, octopus.isBlinking ? 2 : eyeRadius, 0, 0, Math.PI * 2)
  ctx.fill()
  
  if (!octopus.isBlinking) {
    ctx.fillStyle = '#000'
    ctx.beginPath()
    ctx.arc(octopus.x - 25, eyeY, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(octopus.x + 25, eyeY, 8, 0, Math.PI * 2)
    ctx.fill()
    
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(octopus.x - 22, eyeY - 3, 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(octopus.x + 28, eyeY - 3, 3, 0, Math.PI * 2)
    ctx.fill()
  }
}

const gameLoop = () => {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return
  
  update(canvas)
  draw(ctx, canvas)
  
  animationId = requestAnimationFrame(gameLoop)
}

const getMousePos = (e: MouseEvent | TouchEvent) => {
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

const isInsideOctopus = (x: number, y: number) => {
  const dx = x - octopus.x
  const dy = y - octopus.y
  return dx * dx + dy * dy < octopus.size * octopus.size
}

const handleMouseDown = (e: MouseEvent | TouchEvent) => {
  const pos = getMousePos(e)
  if (isInsideOctopus(pos.x, pos.y)) {
    isDragging = true
    dragOffsetX = octopus.x - pos.x
    dragOffsetY = octopus.y - pos.y
  }
}

const handleMouseMove = (e: MouseEvent | TouchEvent) => {
  if (!isDragging) return
  const pos = getMousePos(e)
  octopus.x = pos.x + dragOffsetX
  octopus.y = pos.y + dragOffsetY
  octopus.targetX = octopus.x
  octopus.targetY = octopus.y
}

const handleMouseUp = () => {
  isDragging = false
}

onMounted(() => {
  if (canvasRef.value) {
    canvasRef.value.width = window.innerWidth
    canvasRef.value.height = window.innerHeight
    initOctopus(canvasRef.value)
    animationId = requestAnimationFrame(gameLoop)
  }
  
  window.addEventListener('mouseup', handleMouseUp)
  window.addEventListener('mousemove', handleMouseMove as any)
  window.addEventListener('touchend', handleMouseUp)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('mouseup', handleMouseUp)
  window.removeEventListener('mousemove', handleMouseMove as any)
  window.removeEventListener('touchend', handleMouseUp)
})
</script>

<template>
  <div class="ocquarium">
    <canvas
      ref="canvasRef"
      @mousedown="handleMouseDown"
      @touchstart.prevent="handleMouseDown"
      @touchmove.prevent="handleMouseMove"
    />
    <div class="hint">拖拽章鱼</div>
  </div>
</template>

<style scoped>
.ocquarium {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #1a1a2e;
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
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}
</style>
