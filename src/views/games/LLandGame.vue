<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { EasterEgg } from '../../types'

defineProps<{
  egg?: EasterEgg
}>()

const canvasRef = ref<HTMLCanvasElement>()
let animationId: number | null = null

interface Obstacle {
  x: number
  gapY: number
  gapHeight: number
  width: number
  passed: boolean
}

interface Cloud {
  x: number
  y: number
  size: number
  speed: number
}

let droid = { x: 100, y: 200, vy: 0, rotation: 0 }
let obstacles: Obstacle[] = []
let clouds: Cloud[] = []
let score = 0
let gameOver = false
let gameStarted = false
let scoreRef = ref(0)

const gravity = 0.5
const jumpForce = -10
const obstacleSpeed = 4
const gapHeight = 160
const obstacleWidth = 60
const spawnInterval = 1500

let lastSpawnTime = 0

const resetGame = () => {
  droid = { x: 100, y: 200, vy: 0, rotation: 0 }
  obstacles = []
  clouds = []
  score = 0
  gameOver = false
  gameStarted = false
  scoreRef.value = 0
  lastSpawnTime = 0
}

const spawnObstacle = (canvasWidth: number, canvasHeight: number) => {
  const minGapY = 100
  const maxGapY = canvasHeight - 100 - gapHeight
  obstacles.push({
    x: canvasWidth,
    gapY: minGapY + Math.random() * (maxGapY - minGapY),
    gapHeight,
    width: obstacleWidth,
    passed: false
  })
}

const spawnCloud = (canvasWidth: number, canvasHeight: number) => {
  clouds.push({
    x: canvasWidth,
    y: Math.random() * (canvasHeight * 0.6),
    size: 20 + Math.random() * 40,
    speed: 1 + Math.random() * 2
  })
}

const update = (canvas: HTMLCanvasElement) => {
  if (gameOver || !gameStarted) return

  droid.vy += gravity
  droid.y += droid.vy
  droid.rotation = Math.min(Math.max(droid.vy * 2, -30), 90)

  if (droid.y < 0) {
    droid.y = 0
    droid.vy = 0
  }
  if (droid.y > canvas.height - 60) {
    droid.y = canvas.height - 60
    droid.vy = 0
  }

  obstacles.forEach(obs => {
    obs.x -= obstacleSpeed
  })
  obstacles = obstacles.filter(obs => obs.x + obs.width > 0)

  obstacles.forEach(obs => {
    if (
      droid.x + 30 > obs.x &&
      droid.x - 30 < obs.x + obs.width &&
      (droid.y - 25 < obs.gapY || droid.y + 25 > obs.gapY + obs.gapHeight)
    ) {
      gameOver = true
    }
    
    if (!obs.passed && obs.x + obs.width < droid.x) {
      obs.passed = true
      score++
      scoreRef.value = score
    }
  })

  clouds.forEach(cloud => {
    cloud.x -= cloud.speed
  })
  clouds = clouds.filter(cloud => cloud.x + cloud.size > 0)
}

const drawDroid = (ctx: CanvasRenderingContext2D) => {
  ctx.save()
  ctx.translate(droid.x, droid.y)
  ctx.rotate((droid.rotation * Math.PI) / 180)

  ctx.fillStyle = '#3DDC84'
  ctx.beginPath()
  ctx.arc(0, 0, 25, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#3DDC84'
  ctx.fillRect(-30, -10, 10, 20)
  ctx.fillRect(-30, -10, 10, 10)
  ctx.fillRect(-30, 0, 10, 10)

  ctx.fillStyle = '#000'
  ctx.beginPath()
  ctx.arc(-8, -5, 5, 0, Math.PI * 2)
  ctx.arc(8, -5, 5, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#3DDC84'
  ctx.beginPath()
  ctx.arc(0, 15, 15, 0, Math.PI, false)
  ctx.fill()

  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(-8, -5, 2, 0, Math.PI * 2)
  ctx.arc(8, -5, 2, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

const draw = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
  gradient.addColorStop(0, '#87CEEB')
  gradient.addColorStop(1, '#E0F7FA')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.fillStyle = '#90EE90'
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40)

  clouds.forEach(cloud => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.beginPath()
    ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2)
    ctx.arc(cloud.x + cloud.size * 0.8, cloud.y - cloud.size * 0.2, cloud.size * 0.7, 0, Math.PI * 2)
    ctx.arc(cloud.x + cloud.size * 1.5, cloud.y, cloud.size * 0.8, 0, Math.PI * 2)
    ctx.fill()
  })

  obstacles.forEach(obs => {
    ctx.fillStyle = '#8BC34A'
    ctx.fillRect(obs.x, 0, obs.width, obs.gapY)
    ctx.fillRect(obs.x, obs.gapY + obs.gapHeight, obs.width, canvas.height - obs.gapY - obs.gapHeight)

    ctx.fillStyle = '#689F38'
    ctx.fillRect(obs.x + 5, 0, obs.width - 10, obs.gapY)
    ctx.fillRect(obs.x + 5, obs.gapY + obs.gapHeight, obs.width - 10, canvas.height - obs.gapY - obs.gapHeight)

    ctx.fillStyle = '#33691E'
    ctx.fillRect(obs.x, obs.gapY - 10, obs.width, 10)
    ctx.fillRect(obs.x, obs.gapY + obs.gapHeight, obs.width, 10)
  })

  drawDroid(ctx)

  if (!gameStarted && !gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#fff'
    ctx.font = '32px Roboto'
    ctx.textAlign = 'center'
    ctx.fillText('点击或按空格开始', canvas.width / 2, canvas.height / 2)
  }

  if (gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#fff'
    ctx.font = '48px Roboto'
    ctx.textAlign = 'center'
    ctx.fillText('游戏结束', canvas.width / 2, canvas.height / 2 - 40)
    ctx.font = '32px Roboto'
    ctx.fillText(`得分: ${score}`, canvas.width / 2, canvas.height / 2 + 20)
    ctx.font = '20px Roboto'
    ctx.fillText('点击重新开始', canvas.width / 2, canvas.height / 2 + 70)
  }
}

const gameLoop = (timestamp: number) => {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return

  if (timestamp - lastSpawnTime > spawnInterval) {
    spawnObstacle(canvas.width, canvas.height)
    if (Math.random() > 0.5) {
      spawnCloud(canvas.width, canvas.height)
    }
    lastSpawnTime = timestamp
  }

  update(canvas)
  draw(ctx, canvas)

  animationId = requestAnimationFrame(gameLoop)
}

const handleAction = () => {
  if (gameOver) {
    resetGame()
    return
  }
  
  if (!gameStarted) {
    gameStarted = true
  }
  
  droid.vy = jumpForce
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.code === 'Space' || e.code === 'ArrowUp') {
    e.preventDefault()
    handleAction()
  }
}

const handleClick = () => {
  handleAction()
}

onMounted(() => {
  if (canvasRef.value) {
    canvasRef.value.width = window.innerWidth
    canvasRef.value.height = window.innerHeight
    
    for (let i = 0; i < 5; i++) {
      clouds.push({
        x: Math.random() * canvasRef.value.width,
        y: Math.random() * (canvasRef.value.height * 0.5),
        size: 20 + Math.random() * 40,
        speed: 1 + Math.random() * 2
      })
    }
    
    animationId = requestAnimationFrame(gameLoop)
  }
  
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('keydown', handleKeyDown)
})
</script>

<template>
  <div class="lland">
    <canvas ref="canvasRef" @click="handleClick" />
    <div class="score">{{ scoreRef }}</div>
  </div>
</template>

<style scoped>
.lland {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.score {
  position: fixed;
  top: 80px;
  right: 20px;
  font-size: 48px;
  font-weight: bold;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}
</style>
