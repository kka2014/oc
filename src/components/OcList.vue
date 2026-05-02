<template>
  <div class="card">
    <div class="search-bar">
      <input type="text" v-model="searchText" placeholder="🔍 搜索OC姓名、元素...">
      <button @click="searchText=''" class="btn-outline">清除</button>
    </div>
    <div class="oc-grid">
      <div v-for="oc in filteredOcs" :key="oc.id" class="oc-card">
        <div class="oc-name">{{ oc.name }}<span class="oc-badge">{{ oc.gender }} · {{ oc.age }}岁</span></div>
        <div class="oc-info-row"><span class="oc-info-item">🎂 {{ oc.birthday || '?' }}</span><span class="oc-info-item">📏 {{ oc.height }}</span><span class="oc-info-item">🧠 {{ oc.mbti || '' }}</span></div>
        <div class="oc-elements"><span v-for="ele in (oc.elements || '').split(',')" class="element-tag">{{ ele.trim() }}</span></div>
        <div class="oc-desc"><strong>✨ 外貌</strong><br>{{ oc.appearance || '暂无' }}</div>
        <div class="oc-desc"><strong>💭 性格</strong><br>{{ oc.personality || '暂无' }}</div>
        <div class="oc-actions"><button class="btn-sm" @click="$emit('edit', oc)">编辑</button><button class="btn-sm btn-outline" @click="$emit('delete', oc.id)">删除</button></div>
      </div>
      <div v-if="filteredOcs.length === 0" style="text-align:center; padding:40px;">暂无OC，添加第一个角色吧～</div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
const props = defineProps({ ocs: Array })
const emit = defineEmits(['edit', 'delete'])
const searchText = ref('')
const filteredOcs = computed(() => {
  if (!searchText.value) return props.ocs
  const kw = searchText.value.toLowerCase()
  return props.ocs.filter(o => o.name?.includes(kw) || o.elements?.includes(kw) || o.personality?.includes(kw))
})
</script>