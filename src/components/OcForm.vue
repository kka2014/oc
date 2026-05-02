<template>
  <div class="card">
    <h3>{{ editMode ? '✏️ 编辑角色' : '➕ 添加新OC' }}</h3>
    <div class="form-grid">
      <div class="form-group"><label>姓名 *</label><input v-model="form.name" placeholder="例：塞莉克丝"></div>
      <div class="form-group"><label>英文名</label><input v-model="form.englishName" placeholder="Salix"></div>
      <div class="form-group"><label>性别</label><select v-model="form.gender"><option>女</option><option>男</option></select></div>
      <div class="form-group"><label>生日</label><input v-model="form.birthday" placeholder="4.12"></div>
      <div class="form-group"><label>星座</label><input v-model="form.zodiac" placeholder="白羊座"></div>
      <div class="form-group"><label>年龄</label><input v-model="form.age" placeholder="18"></div>
      <div class="form-group"><label>身高</label><input v-model="form.height" placeholder="170cm"></div>
      <div class="form-group"><label>体重</label><input v-model="form.weight" placeholder="50kg"></div>
      <div class="form-group"><label>MBTI</label><input v-model="form.mbti" placeholder="ENTJ-A"></div>
      <div class="form-group"><label>发色/RGB</label><input v-model="form.hairColor" placeholder="天青色 #c3e0e7"></div>
      <div class="form-group"><label>瞳色/RGB</label><input v-model="form.eyeColor" placeholder="柳色 #a8cd34"></div>
      <div class="form-group"><label>外貌特征</label><textarea v-model="form.appearance" rows="2"></textarea></div>
      <div class="form-group"><label>相关元素</label><input v-model="form.elements" placeholder="白百合、格纹、柳枝"></div>
      <div class="form-group"><label>性格简介</label><textarea v-model="form.personality" rows="2"></textarea></div>
      <div class="form-group"><label>背景故事</label><textarea v-model="form.background" rows="3"></textarea></div>
      <div class="form-group"><label>能力/特点</label><input v-model="form.ability"></div>
      <div class="form-group"><label>喜欢的事物</label><input v-model="form.likes"></div>
      <div class="form-group"><label>人际关系</label><textarea v-model="form.relationships" rows="2"></textarea></div>
    </div>
    <div class="action-bar">
      <button @click="resetForm" class="btn-outline">清空</button>
      <button v-if="!editMode" @click="emitSubmit">✨ 保存角色</button>
      <button v-if="editMode" @click="emitUpdate">✏️ 更新角色</button>
      <button v-if="editMode" @click="emitCancel" class="btn-outline">取消</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({ editMode: Boolean, editData: Object })
const emit = defineEmits(['submit', 'update', 'cancel'])

const defaultForm = {
  name: '', englishName: '', gender: '女', birthday: '', zodiac: '', age: '', height: '', weight: '', mbti: '',
  hairColor: '', eyeColor: '', appearance: '', elements: '', personality: '', background: '', ability: '', likes: '', relationships: ''
}
const form = ref({ ...defaultForm })

watch(() => props.editData, (newData) => {
  if (newData) form.value = { ...newData }
}, { immediate: true, deep: true })

const resetForm = () => { form.value = { ...defaultForm } }
const emitSubmit = () => { if(form.value.name) emit('submit', { ...form.value }); else alert('请填写姓名'); resetForm() }
const emitUpdate = () => emit('update', { ...form.value })
const emitCancel = () => { resetForm(); emit('cancel') }
</script>