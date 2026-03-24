<script setup lang="ts">
import type { EasterEgg } from '../../types'

defineProps<{
  egg?: EasterEgg
}>()

const desserts = [
  { name: 'Cupcake', year: '2009', emoji: '🧁' },
  { name: 'Donut', year: '2009', emoji: '🍩' },
  { name: 'Eclair', year: '2009', emoji: '🥐' },
  { name: 'Froyo', year: '2010', emoji: '🍨' },
  { name: 'Gingerbread', year: '2010', emoji: '🍪' },
  { name: 'Honeycomb', year: '2011', emoji: '🍯' },
  { name: 'Ice Cream Sandwich', year: '2011', emoji: '🍦' },
  { name: 'Jelly Bean', year: '2012', emoji: '🫘' },
  { name: 'KitKat', year: '2013', emoji: '🍫' },
  { name: 'Lollipop', year: '2014', emoji: '🍭' },
  { name: 'Marshmallow', year: '2015', emoji: '棉花糖' },
  { name: 'Nougat', year: '2016', emoji: '🍫' },
  { name: 'Oreo', year: '2017', emoji: '🍪' },
  { name: 'Pie', year: '2018', emoji: '🥧' }
]
</script>

<template>
  <div class="dessert-case">
    <div class="case-container">
      <h2 class="title">Android Dessert Case</h2>
      <p class="subtitle">Android 甜点进化史</p>
      
      <div class="desserts-shelf">
        <div class="dessert-item" v-for="(dessert, index) in desserts" :key="index">
          <div class="dessert-icon">{{ dessert.emoji }}</div>
          <div class="dessert-name">{{ dessert.name }}</div>
          <div class="dessert-year">{{ dessert.year }}</div>
        </div>
      </div>
    </div>
    
    <div class="decoration">
      <div class="android-robot">
        <svg viewBox="0 0 24 24" width="80" height="80" fill="#3DDC84">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dessert-case {
  min-height: 100vh;
  background: linear-gradient(135deg, #5D4037 0%, #3E2723 100%);
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.case-container {
  background: linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
  border-radius: 24px;
  padding: 32px;
  max-width: 800px;
  width: 100%;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.1);
}

.title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  color: #D7CCC8;
  margin-bottom: 8px;
}

.subtitle {
  text-align: center;
  color: rgba(255,255,255,0.6);
  margin-bottom: 32px;
}

.desserts-shelf {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 20px;
}

.dessert-item {
  background: rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  transition: transform 0.2s, background 0.2s;
}

.dessert-item:hover {
  transform: translateY(-4px);
  background: rgba(255,255,255,0.15);
}

.dessert-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.dessert-name {
  font-size: 14px;
  font-weight: 600;
  color: #EFEBE9;
  margin-bottom: 4px;
}

.dessert-year {
  font-size: 12px;
  color: rgba(255,255,255,0.5);
}

.decoration {
  margin-top: 32px;
  text-align: center;
}

.android-robot {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
</style>
