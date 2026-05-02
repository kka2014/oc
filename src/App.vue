<template>
  <div class="app-container">
    <!-- 顶部通知 -->
    <div v-if="notification.show" class="notification" :class="notification.type">
      {{ notification.message }}
    </div>

    <div class="header">
      <div>
        <h1>📖 OC叙事工坊</h1>
        <div class="sub">角色档案 · 编年时间线 · 故事管理</div>
      </div>
      <div class="tabs">
        <button class="tab-btn" :class="{ active: activeTab === 'oc' }" @click="activeTab = 'oc'">📋 OC档案库</button>
        <button class="tab-btn" :class="{ active: activeTab === 'story' }" @click="activeTab = 'story'">📖 故事时间线</button>
      </div>
    </div>

    <!-- OC 管理 -->
    <div v-show="activeTab === 'oc'">
      <div class="card">
        <h3>{{ editOcMode ? '✏️ 编辑角色' : '➕ 添加新OC' }}</h3>
        <div class="form-grid">
          <div class="form-group"><label>姓名 *</label><input v-model="ocForm.name" placeholder="例：塞莉克丝"></div>
          <div class="form-group"><label>英文名</label><input v-model="ocForm.englishName" placeholder="Salix"></div>
          <div class="form-group"><label>性别</label><select v-model="ocForm.gender"><option>女</option><option>男</option></select></div>
          <div class="form-group"><label>生日</label><input v-model="ocForm.birthday" placeholder="4.12"></div>
          <div class="form-group"><label>星座</label><input v-model="ocForm.zodiac" placeholder="白羊座"></div>
          <div class="form-group"><label>年龄</label><input v-model="ocForm.age" placeholder="18"></div>
          <div class="form-group"><label>身高</label><input v-model="ocForm.height" placeholder="170cm"></div>
          <div class="form-group"><label>体重</label><input v-model="ocForm.weight" placeholder="50kg"></div>
          <div class="form-group"><label>MBTI</label><input v-model="ocForm.mbti" placeholder="ENTJ-A"></div>
          <div class="form-group"><label>发色/RGB</label><input v-model="ocForm.hairColor" placeholder="天青色 #c3e0e7"></div>
          <div class="form-group"><label>瞳色/RGB</label><input v-model="ocForm.eyeColor" placeholder="柳色 #a8cd34"></div>
          <div class="form-group"><label>外貌特征</label><textarea v-model="ocForm.appearance" rows="2"></textarea></div>
          <div class="form-group"><label>相关元素</label><input v-model="ocForm.elements" placeholder="白百合、格纹、柳枝"></div>
          <div class="form-group"><label>性格简介</label><textarea v-model="ocForm.personality" rows="2"></textarea></div>
          <div class="form-group"><label>背景故事</label><textarea v-model="ocForm.background" rows="3"></textarea></div>
          <div class="form-group"><label>能力/特点</label><input v-model="ocForm.ability"></div>
          <div class="form-group"><label>喜欢的事物</label><input v-model="ocForm.likes"></div>
          <div class="form-group"><label>人际关系</label><textarea v-model="ocForm.relationships" rows="2"></textarea></div>
        </div>
        <div class="action-bar">
          <button @click="resetOcForm" class="btn-outline">清空</button>
          <button v-if="!editOcMode" @click="saveOc">✨ 保存角色</button>
          <button v-if="editOcMode" @click="updateOc">✏️ 更新角色</button>
          <button v-if="editOcMode" @click="cancelEditOc" class="btn-outline">取消</button>
        </div>
      </div>

      <div class="card">
        <div class="search-bar">
          <input type="text" v-model="ocSearch" placeholder="🔍 搜索OC姓名、元素...">
          <button @click="ocSearch = ''" class="btn-outline">清除</button>
          <span class="count-badge">共 {{ filteredOcs.length }} 个角色</span>
        </div>
        <div class="oc-grid">
          <div v-for="oc in filteredOcs" :key="oc.id" class="oc-card">
            <div class="oc-name">{{ oc.name }}<span class="oc-badge">{{ oc.gender }} · {{ oc.age }}岁</span></div>
            <div class="oc-info-row"><span>🎂 {{ oc.birthday || '?' }}</span><span>📏 {{ oc.height }}</span><span>🧠 {{ oc.mbti || '' }}</span></div>
            <div class="oc-elements"><span v-for="ele in (oc.elements || '').split(',')" class="element-tag">{{ ele.trim() }}</span></div>
            <div class="oc-desc"><strong>✨ 外貌</strong><br>{{ oc.appearance || '暂无' }}</div>
            <div class="oc-desc"><strong>💭 性格</strong><br>{{ oc.personality || '暂无' }}</div>
            <div class="oc-actions"><button class="btn-sm" @click="editOc(oc)">编辑</button><button class="btn-sm btn-outline" @click="deleteOc(oc.id)">删除</button></div>
          </div>
          <div v-if="filteredOcs.length === 0" class="empty-message">暂无OC，添加第一个角色吧</div>
        </div>
      </div>
    </div>

    <!-- 故事管理 -->
    <div v-show="activeTab === 'story'">
      <div class="card">
        <h3>{{ editStoryMode ? '✏️ 编辑故事' : '📖 添加新故事' }}</h3>
        <div class="form-grid">
          <div class="form-group"><label>故事标题 *</label><input v-model="storyForm.title" placeholder="例：暗巷契约"></div>
          <div class="form-group"><label>时间 *</label><input v-model="storyForm.eventDate" placeholder="纪元1024年·霜月"></div>
          <div class="form-group"><label>关联OC/标签</label><input v-model="storyForm.tags" placeholder="塞莉克丝,契约"></div>
          <div class="form-group"><label>故事内容</label><textarea v-model="storyForm.content" rows="3"></textarea></div>
        </div>
        <div class="action-bar">
          <button @click="resetStoryForm" class="btn-outline">清空</button>
          <button v-if="!editStoryMode" @click="saveStory">✨ 添加故事</button>
          <button v-if="editStoryMode" @click="updateStory">✏️ 更新故事</button>
          <button v-if="editStoryMode" @click="cancelEditStory" class="btn-outline">取消</button>
        </div>
      </div>

      <div class="card">
        <div class="search-bar">
          <input type="text" v-model="storySearch" placeholder="🔍 搜索故事...">
          <button @click="storySearch = ''" class="btn-outline">清除</button>
          <span class="count-badge">共 {{ filteredStories.length }} 个故事</span>
        </div>
        <div class="timeline">
          <div v-for="story in filteredStories" :key="story.id" class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-date">📅 {{ story.eventDate }}</div>
            <div class="timeline-title">{{ story.title }}</div>
            <div class="timeline-story">{{ story.content }}</div>
            <div class="timeline-meta"><span class="tag">🏷️ {{ story.tags || '未标记' }}</span>
              <div><button class="btn-sm" @click="editStory(story)">编辑</button><button class="btn-sm btn-outline" @click="deleteStory(story.id)">删除</button></div>
            </div>
          </div>
          <div v-if="filteredStories.length === 0" class="empty-message">暂无故事，添加第一个吧</div>
        </div>
      </div>
    </div>

    <div class="status-badge" :style="{ background: backendStatus ? '#2c7f8c' : '#cf6f6f' }">
      {{ backendStatus ? '✅ 已连接后端 (MySQL)' : '⚠️ 离线模式 (数据保存在浏览器)' }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const API_BASE = 'http://localhost:8080/api'

const activeTab = ref('oc')
const backendStatus = ref(false)

// 通知状态
const notification = ref({ show: false, message: '', type: 'success' })

function showNotification(message, type = 'success') {
  notification.value = { show: true, message, type }
  setTimeout(() => {
    notification.value.show = false
  }, 2000)
}

// OC 数据
const ocs = ref([])
const ocForm = ref({
  name: '', englishName: '', gender: '女', birthday: '', zodiac: '', age: '', height: '', weight: '', mbti: '',
  hairColor: '', eyeColor: '', appearance: '', elements: '', personality: '', background: '', ability: '', likes: '', relationships: ''
})
const editOcMode = ref(false)
const editOcId = ref(null)
const ocSearch = ref('')

// 故事数据
const stories = ref([])
const storyForm = ref({ title: '', eventDate: '', tags: '', content: '' })
const editStoryMode = ref(false)
const editStoryId = ref(null)
const storySearch = ref('')

// 检查后端
async function checkBackend() {
  try {
    await axios.get(`${API_BASE}/ocs`, { timeout: 3000 })
    backendStatus.value = true
    return true
  } catch {
    backendStatus.value = false
    return false
  }
}

// 加载 OC
async function loadOcs() {
  const connected = await checkBackend()
  if (connected) {
    try {
      const res = await axios.get(`${API_BASE}/ocs`)
      if (res.data && res.data.code === 200) {
        ocs.value = res.data.data || []
        return
      }
    } catch (e) { console.error(e) }
  }
  const local = localStorage.getItem('oc_characters')
  ocs.value = local ? JSON.parse(local) : []
}

// 加载故事
async function loadStories() {
  const connected = await checkBackend()
  if (connected) {
    try {
      const res = await axios.get(`${API_BASE}/stories`)
      if (res.data && res.data.code === 200) {
        stories.value = res.data.data || []
        return
      }
    } catch (e) { console.error(e) }
  }
  const local = localStorage.getItem('oc_stories')
  stories.value = local ? JSON.parse(local) : []
}

// 保存 OC
async function saveOc() {
  if (!ocForm.value.name) {
    showNotification('请填写姓名', 'error')
    return
  }
  
  const dataToSend = {
    name: ocForm.value.name || '',
    englishName: ocForm.value.englishName || '',
    gender: ocForm.value.gender || '女',
    birthday: ocForm.value.birthday || '',
    zodiac: ocForm.value.zodiac || '',
    age: ocForm.value.age || '',
    height: ocForm.value.height || '',
    weight: ocForm.value.weight || '',
    mbti: ocForm.value.mbti || '',
    hairColor: ocForm.value.hairColor || '',
    eyeColor: ocForm.value.eyeColor || '',
    appearance: ocForm.value.appearance || '',
    elements: ocForm.value.elements || '',
    personality: ocForm.value.personality || '',
    background: ocForm.value.background || '',
    ability: ocForm.value.ability || '',
    likes: ocForm.value.likes || '',
    relationships: ocForm.value.relationships || ''
  }
  
  if (backendStatus.value) {
    try {
      const res = await axios.post(`${API_BASE}/ocs`, dataToSend)
      if (res.data && res.data.code === 200) {
        await loadOcs()
        resetOcForm()
        showNotification('保存成功', 'success')
        return
      }
    } catch (err) {
      console.error('保存失败:', err)
      showNotification('保存失败', 'error')
    }
  } else {
    const newOc = { ...dataToSend, id: Date.now() }
    ocs.value.push(newOc)
    localStorage.setItem('oc_characters', JSON.stringify(ocs.value))
    resetOcForm()
    showNotification('已保存到本地', 'success')
  }
}

// 编辑 OC
function editOc(oc) {
  editOcMode.value = true
  editOcId.value = oc.id
  ocForm.value = { ...oc }
}

// 更新 OC
async function updateOc() {
  if (backendStatus.value) {
    try {
      await axios.put(`${API_BASE}/ocs/${editOcId.value}`, ocForm.value)
      await loadOcs()
      resetOcForm()
      showNotification('更新成功', 'success')
      return
    } catch (err) {
      console.error('更新失败:', err)
      showNotification('更新失败', 'error')
    }
  }
  const index = ocs.value.findIndex(o => o.id === editOcId.value)
  if (index !== -1) {
    ocs.value[index] = { ...ocForm.value, id: editOcId.value }
    localStorage.setItem('oc_characters', JSON.stringify(ocs.value))
    resetOcForm()
    showNotification('已更新到本地', 'success')
  }
}

// 删除 OC
async function deleteOc(id) {
  if (!confirm('确定删除这个角色吗？')) return
  if (backendStatus.value) {
    try {
      await axios.delete(`${API_BASE}/ocs/${id}`)
      await loadOcs()
      showNotification('删除成功', 'success')
      return
    } catch (err) {
      console.error('删除失败:', err)
      showNotification('删除失败', 'error')
    }
  }
  ocs.value = ocs.value.filter(o => o.id !== id)
  localStorage.setItem('oc_characters', JSON.stringify(ocs.value))
  showNotification('已从本地删除', 'success')
}

function resetOcForm() {
  ocForm.value = {
    name: '', englishName: '', gender: '女', birthday: '', zodiac: '', age: '', height: '', weight: '', mbti: '',
    hairColor: '', eyeColor: '', appearance: '', elements: '', personality: '', background: '', ability: '', likes: '', relationships: ''
  }
  editOcMode.value = false
  editOcId.value = null
}
function cancelEditOc() { resetOcForm() }

// 故事操作
async function saveStory() {
  if (!storyForm.value.title || !storyForm.value.eventDate) {
    showNotification('请填写标题和时间', 'error')
    return
  }
  if (backendStatus.value) {
    try {
      await axios.post(`${API_BASE}/stories`, storyForm.value)
      await loadStories()
      resetStoryForm()
      showNotification('保存成功', 'success')
      return
    } catch (err) {
      console.error('保存失败:', err)
      showNotification('保存失败', 'error')
    }
  }
  const newStory = { ...storyForm.value, id: Date.now() }
  stories.value.push(newStory)
  localStorage.setItem('oc_stories', JSON.stringify(stories.value))
  resetStoryForm()
  showNotification('已保存到本地', 'success')
}

function editStory(story) {
  editStoryMode.value = true
  editStoryId.value = story.id
  storyForm.value = { ...story }
}

async function updateStory() {
  if (backendStatus.value) {
    try {
      await axios.put(`${API_BASE}/stories/${editStoryId.value}`, storyForm.value)
      await loadStories()
      resetStoryForm()
      showNotification('更新成功', 'success')
      return
    } catch (err) {
      showNotification('更新失败', 'error')
    }
  }
  const index = stories.value.findIndex(s => s.id === editStoryId.value)
  if (index !== -1) {
    stories.value[index] = { ...storyForm.value, id: editStoryId.value }
    localStorage.setItem('oc_stories', JSON.stringify(stories.value))
    resetStoryForm()
    showNotification('已更新到本地', 'success')
  }
}

async function deleteStory(id) {
  if (!confirm('确定删除这个故事吗？')) return
  if (backendStatus.value) {
    try {
      await axios.delete(`${API_BASE}/stories/${id}`)
      await loadStories()
      showNotification('删除成功', 'success')
      return
    } catch (err) {
      showNotification('删除失败', 'error')
    }
  }
  stories.value = stories.value.filter(s => s.id !== id)
  localStorage.setItem('oc_stories', JSON.stringify(stories.value))
  showNotification('已从本地删除', 'success')
}

function resetStoryForm() {
  storyForm.value = { title: '', eventDate: '', tags: '', content: '' }
  editStoryMode.value = false
  editStoryId.value = null
}
function cancelEditStory() { resetStoryForm() }

// 搜索过滤
const filteredOcs = computed(() => {
  if (!ocSearch.value) return ocs.value
  const kw = ocSearch.value.toLowerCase()
  return ocs.value.filter(o => o.name?.includes(kw) || o.elements?.includes(kw))
})

const filteredStories = computed(() => {
  if (!storySearch.value) return stories.value
  const kw = storySearch.value.toLowerCase()
  return stories.value.filter(s => s.title?.includes(kw) || s.tags?.includes(kw))
})

onMounted(async () => {
  await loadOcs()
  await loadStories()
})
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; font-family: system-ui, 'Segoe UI', 'PingFang SC', Roboto, sans-serif; }
body { background: #f0f4f8; padding: 24px 20px; color: #1e2f3e; }
.app-container { max-width: 1600px; margin: 0 auto; }
.header { margin-bottom: 28px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 15px; }
h1 { font-size: 2rem; font-weight: 700; background: linear-gradient(135deg, #2c5f7a, #1e3e54); -webkit-background-clip: text; background-clip: text; color: transparent; }
.sub { color: #4a6272; margin-top: 6px; font-size: 0.9rem; border-left: 3px solid #3e8e9e; padding-left: 12px; }
.tabs { display: flex; gap: 12px; background: white; padding: 8px; border-radius: 60px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.tab-btn { background: transparent; border: none; padding: 10px 24px; border-radius: 40px; font-weight: 600; cursor: pointer; color: #5a7a8a; transition: 0.2s; }
.tab-btn.active { background: #2c7f8c; color: white; }
.card { background: white; border-radius: 24px; padding: 24px; margin-bottom: 28px; border: 1px solid #e2edf2; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
.card h3 { margin-bottom: 20px; font-size: 1.2rem; color: #1f4e62; }
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group label { font-weight: 600; font-size: 0.8rem; color: #2c5a6e; }
input, textarea, select { border: 1px solid #dce5ea; border-radius: 14px; padding: 10px 14px; font-size: 0.9rem; outline: none; }
input:focus, textarea:focus, select:focus { border-color: #3c9eb3; box-shadow: 0 0 0 3px rgba(60,158,179,0.1); }
textarea { resize: vertical; min-height: 70px; }
button { background: #2c7f8c; border: none; color: white; font-weight: 600; padding: 10px 24px; border-radius: 40px; cursor: pointer; transition: 0.2s; }
button:hover { background: #1f616c; transform: translateY(-1px); }
.btn-outline { background: white; border: 1px solid #2c7f8c; color: #2c7f8c; }
.btn-outline:hover { background: #eef7f9; transform: none; }
.btn-sm { padding: 5px 12px; font-size: 0.7rem; }
.action-bar { display: flex; justify-content: flex-end; gap: 12px; margin-top: 20px; }
.search-bar { display: flex; gap: 12px; margin-bottom: 20px; align-items: center; flex-wrap: wrap; }
.search-bar input { flex: 1; min-width: 200px; }
.count-badge { background: #eef3f6; padding: 6px 12px; border-radius: 40px; font-size: 0.8rem; }
.oc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 20px; }
.oc-card { background: #fefefe; border-radius: 20px; border: 1px solid #e8eef2; padding: 18px; transition: 0.2s; }
.oc-card:hover { border-color: #c5dce5; box-shadow: 0 8px 20px rgba(0,0,0,0.05); }
.oc-name { font-size: 1.4rem; font-weight: 700; color: #1f4e62; display: flex; justify-content: space-between; margin-bottom: 12px; }
.oc-badge { background: #e5f0f3; padding: 4px 10px; border-radius: 30px; font-size: 0.7rem; font-weight: normal; }
.oc-info-row { display: flex; flex-wrap: wrap; gap: 12px; margin: 12px 0; }
.oc-info-row span { background: #f4f8fa; padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; }
.oc-elements { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
.element-tag { background: #eef2f5; padding: 3px 10px; border-radius: 20px; font-size: 0.7rem; }
.oc-desc { margin: 12px 0; line-height: 1.5; color: #3a5e70; font-size: 0.85rem; }
.oc-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 12px; padding-top: 10px; border-top: 1px dashed #e0eef3; }
.timeline { position: relative; padding-left: 30px; }
.timeline::before { content: ''; position: absolute; left: 12px; top: 12px; bottom: 12px; width: 3px; background: linear-gradient(to bottom, #bdd9e2, #6c9eae); border-radius: 3px; }
.timeline-item { position: relative; margin-bottom: 24px; background: #fefefd; border-radius: 18px; padding: 16px 20px; border: 1px solid #e0edf0; transition: 0.2s; }
.timeline-item:hover { border-color: #c5dce5; box-shadow: 0 8px 18px rgba(0,0,0,0.05); }
.timeline-dot { position: absolute; left: -30px; top: 20px; width: 14px; height: 14px; background: #3e8e9e; border: 3px solid white; border-radius: 50%; box-shadow: 0 0 0 2px #c1dee8; }
.timeline-date { font-weight: 700; color: #2c5f7a; font-size: 0.8rem; background: #eaf4f8; display: inline-block; padding: 4px 12px; border-radius: 40px; margin-bottom: 10px; }
.timeline-title { font-size: 1.1rem; font-weight: 700; color: #1f4e62; margin-bottom: 6px; }
.timeline-story { color: #2e4758; line-height: 1.45; }
.timeline-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; font-size: 0.75rem; flex-wrap: wrap; gap: 8px; }
.tag { background: #e5f0f3; padding: 4px 10px; border-radius: 30px; }
.empty-message { text-align: center; padding: 40px; color: #8ba8b5; background: #fafeff; border-radius: 32px; }
.status-badge { position: fixed; bottom: 20px; right: 20px; padding: 8px 16px; border-radius: 40px; font-size: 0.7rem; color: white; z-index: 100; }

/* 通知样式 */
.notification {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  border-radius: 40px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  z-index: 1001;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  pointer-events: none;
  animation: slideDown 0.3s ease, fadeOut 0.5s ease 2s forwards;
}
.notification.success { background: #2c7f8c; }
.notification.error { background: #cf6f6f; }
@keyframes slideDown {
  from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}
@keyframes fadeOut {
  to { opacity: 0; visibility: hidden; }
}

@media (max-width: 700px) { .oc-grid { grid-template-columns: 1fr; } .tabs { width: 100%; justify-content: center; } }
</style>