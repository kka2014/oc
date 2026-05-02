<template>
  <div class="card">
    <div class="search-bar">
      <input type="text" v-model="searchText" placeholder="🔍 搜索故事...">
      <button @click="searchText=''" class="btn-outline">清除</button>
    </div>
    <div class="timeline">
      <div v-if="filteredStories.length === 0" class="empty-message">暂无故事～</div>
      <div v-for="story in filteredStories" :key="story.id" class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-date">📅 {{ story.eventDate }}</div>
        <div class="timeline-title">{{ story.title }}</div>
        <div class="timeline-story">{{ story.content }}</div>
        <div class="timeline-meta"><span class="tag">🏷️ {{ story.tags || '未标记' }}</span>
          <div><button class="btn-sm" @click="$emit('edit', story)">编辑</button><button class="btn-sm" @click="$emit('delete', story.id)">删除</button></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
const props = defineProps({ stories: Array })
const emit = defineEmits(['edit', 'delete'])
const searchText = ref('')
const filteredStories = computed(() => {
  if (!searchText.value) return props.stories
  const kw = searchText.value.toLowerCase()
  return props.stories.filter(s => s.title?.includes(kw) || s.tags?.includes(kw) || s.content?.includes(kw))
})
</script>