import axios from 'axios'

// 后端地址（如果后端没启动会自动降级到 localStorage）
const API_BASE = 'http://localhost:8080/api'

export const ocApi = {
    getAll() { return axios.get(`${API_BASE}/ocs`) },
    create(data) { return axios.post(`${API_BASE}/ocs`, data) },
    update(id, data) { return axios.put(`${API_BASE}/ocs/${id}`, data) },
    delete(id) { return axios.delete(`${API_BASE}/ocs/${id}`) }
}

export const storyApi = {
    getAll() { return axios.get(`${API_BASE}/stories`) },
    create(data) { return axios.post(`${API_BASE}/stories`, data) },
    update(id, data) { return axios.put(`${API_BASE}/stories/${id}`, data) },
    delete(id) { return axios.delete(`${API_BASE}/stories/${id}`) }
}