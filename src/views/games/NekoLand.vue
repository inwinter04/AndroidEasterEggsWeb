<script setup lang="ts">
import { ref } from 'vue'
import type { EasterEgg } from '../../types'

defineProps<{
  egg?: EasterEgg
}>()

interface Cat {
  id: number
  name: string
  color: string
  pattern: string
}

const catNames = [
  'Whiskers', 'Mittens', 'Luna', 'Oliver', 'Bella', 'Charlie', 'Lucy', 'Leo',
  'Neko', 'Mochi', 'Shadow', 'Ginger', 'Smokey', 'Tiger', 'Oscar', 'Felix'
]

const cats = ref<Cat[]>([])

const generateHSLColor = () => {
  const h = Math.random() * 360
  const s = 50 + Math.random() * 50
  const l = 40 + Math.random() * 30
  return `hsl(${h}, ${s}%, ${l}%)`
}

const patterns = ['solid', 'tabby', 'spots', 'stripe']

if (cats.value.length === 0) {
  for (let i = 0; i < 8; i++) {
    cats.value.push({
      id: i + 1,
      name: catNames[i],
      color: generateHSLColor(),
      pattern: patterns[Math.floor(Math.random() * patterns.length)]
    })
  }
}

const editName = (cat: Cat) => {
  const newName = prompt('Enter cat name:', cat.name)
  if (newName && newName.trim()) {
    cat.name = newName.trim()
  }
}

const getCatEmoji = (_cat: Cat) => {
  return '🐱'
}
</script>

<template>
  <div class="neko-land">
    <div class="container">
      <h1 class="title">Neko Land</h1>
      <p class="subtitle">猫咪画廊</p>
      
      <div class="cats-grid">
        <div 
          v-for="cat in cats" 
          :key="cat.id" 
          class="cat-card"
          :style="{ backgroundColor: cat.color }"
          @click="editName(cat)"
        >
          <div class="cat-avatar" :style="{ backgroundColor: cat.color }">
            <span class="cat-face">{{ getCatEmoji(cat) }}</span>
            <div class="cat-ears">
              <div class="ear left"></div>
              <div class="ear right"></div>
            </div>
          </div>
          <div class="cat-info">
            <h3 class="cat-name">{{ cat.name }}</h3>
            <p class="cat-pattern">{{ cat.pattern }}</p>
          </div>
          <div class="edit-hint">点击编辑名字</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.neko-land {
  min-height: 100vh;
  background: linear-gradient(135deg, #FFCCBC 0%, #FFAB91 100%);
  padding: 24px;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.title {
  text-align: center;
  font-size: 32px;
  font-weight: 700;
  color: #BF360C;
  margin-bottom: 8px;
}

.subtitle {
  text-align: center;
  color: rgba(0, 0, 0, 0.5);
  margin-bottom: 32px;
}

.cats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
}

.cat-card {
  border-radius: 20px;
  padding: 24px 16px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
}

.cat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.cat-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto 16px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cat-face {
  font-size: 48px;
  position: relative;
  z-index: 1;
}

.cat-ears {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  display: flex;
  justify-content: space-between;
}

.ear {
  width: 20px;
  height: 24px;
  background: inherit;
  border-radius: 50% 50% 0 0;
  transform: rotate(-30deg);
}

.ear.left {
  transform: rotate(30deg);
}

.cat-info {
  position: relative;
  z-index: 1;
}

.cat-name {
  font-size: 16px;
  font-weight: 600;
  color: #3E2723;
  margin-bottom: 4px;
}

.cat-pattern {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.5);
  text-transform: capitalize;
}

.edit-hint {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 10px;
  color: rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: opacity 0.2s;
}

.cat-card:hover .edit-hint {
  opacity: 1;
}
</style>
