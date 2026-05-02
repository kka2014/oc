<template>
  <div class="card">
    <h3>{{ editMode ? '✏️ 编辑故事' : '📖 添加新故事' }}</h3>
    <div class="form-grid">
      <div class="form-group"><label>故事标题 *</label><input v-model="form.title" placeholder="例：暗巷契约"></div>
      <div class="form-group"><label>时间 *</label><input v-model="form.eventDate" placeholder="纪元1024年·霜月"></div>
      <div class="form-group"><label>关联OC/标签</label><input v-model="form.tags" placeholder="塞莉克丝,契约"></div>
      <div class="form-group"><label>故事内容</label><textarea v-model="form.content" rows="3"></textarea></div>
    </div>
    <div class="action-bar">
      <button @click="resetForm" class="btn-outline">清空</button>
      <button v-if="!editMode" @click="emitSubmit">✨ 添加故事</button>
      <button v-if="editMode" @click="emitUpdate">✏️ 更新故事</button>
      <button v-if="editMode" @click="emitCancel" class="btn-outline">取消</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({ editMode: Boolean, editData: Object })
const emit = defineEmits(['submit', 'update', 'cancel'])

const form = ref({ title: '', eventDate: '', tags: '', content: '' })

watch(() => props.editData, (newData) => {
  if (newData) form.value = { ...newData }
}, { immediate: true, deep: true })

const resetForm = () => { form.value = { title: '', eventDate: '', tags: '', content: '' } }
const emitSubmit = () => { if(form.value.title && form.value.eventDate) emit('submit', { ...form.value }); else alert('请填写标题和时间'); resetForm() }
const emitUpdate = () => emit('update', { ...form.value })
const emitCancel = () => { resetForm(); emit('cancel') }
</script>