<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import EasterEggCard from '../components/EasterEggCard.vue'
import SearchBar from '../components/SearchBar.vue'
import { easterEggs } from '../data/easterEggs'

const router = useRouter()
const searchQuery = ref('')
const selectedFilter = ref('all')

const filters = [
  { id: 'all', label: '全部' },
  { id: 'game', label: '游戏' },
  { id: 'simple', label: '简单' }
]

const filteredEggs = computed(() => {
  let result = easterEggs
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(egg => 
      egg.name.toLowerCase().includes(query) ||
      egg.version.toLowerCase().includes(query) ||
      egg.description.toLowerCase().includes(query)
    )
  }
  
  if (selectedFilter.value === 'game') {
    result = result.filter(egg => egg.gameComponent)
  } else if (selectedFilter.value === 'simple') {
    result = result.filter(egg => !egg.gameComponent)
  }
  
  return result
})

const goToEgg = (id: string) => {
  router.push(`/egg/${id}`)
}
</script>

<template>
  <div class="home">
    <header class="header">
      <h1 class="title">Android Easter Eggs</h1>
      <p class="subtitle">探索安卓系统的隐藏彩蛋</p>
    </header>
    
    <div class="search-section">
      <SearchBar v-model="searchQuery" />
    </div>
    
    <div class="filter-tabs">
      <button
        v-for="filter in filters"
        :key="filter.id"
        class="filter-tab"
        :class="{ active: selectedFilter === filter.id }"
        @click="selectedFilter = filter.id"
      >
        {{ filter.label }}
      </button>
    </div>
    
    <div class="egg-list">
      <EasterEggCard
        v-for="egg in filteredEggs"
        :key="egg.id"
        :egg="egg"
        @click="goToEgg(egg.id)"
      />
    </div>
    
    <footer class="footer">
      <p>点击卡片体验彩蛋</p>
    </footer>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  padding: 24px;
  max-width: 600px;
  margin: 0 auto;
}

.header {
  text-align: center;
  padding: 32px 0;
}

.title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 14px;
  opacity: 0.7;
}

.search-section {
  margin-bottom: 16px;
}

.filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.filter-tab {
  flex: 1;
  padding: 10px 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  color: inherit;
  font-size: 14px;
  transition: all 0.2s;
}

.filter-tab.active {
  background: #4CAF50;
  color: white;
}

.filter-tab:hover:not(.active) {
  background: rgba(255, 255, 255, 0.2);
}

.egg-list {
  margin-bottom: 24px;
}

.footer {
  text-align: center;
  padding: 16px;
  opacity: 0.5;
  font-size: 12px;
}
</style>
