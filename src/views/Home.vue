<template>
  <div class="home">
    <h1>Welcome to ApiV3</h1>
    <p>Vue3 + Vite + TypeScript + Pinia</p>
    
    <!-- Pinia Store 示例 -->
    <div class="pinia-demo">
      <h2>Pinia Store 示例</h2>
      <div class="store-info">
        <p>计数器: <strong>{{ exampleStore.count }}</strong></p>
        <div class="button-group">
          <button @click="exampleStore.increment">增加</button>
          <button @click="exampleStore.decrement">减少</button>
        </div>
      </div>
    </div>

    <!-- API 代理测试 -->
    <div class="api-test">
      <h2>API 代理测试 (使用 Pinia Store)</h2>
      <div v-if="apiStore.error" class="error-message">
        <p>错误: {{ apiStore.error }}</p>
        <button @click="apiStore.clearError">清除错误</button>
      </div>
      <div class="button-group">
        <button @click="testApiV1" :disabled="apiStore.isLoading">
          {{ apiStore.isLoading ? '加载中...' : '测试 API V1' }}
        </button>
        <button @click="testApiV2" :disabled="apiStore.isLoading">
          {{ apiStore.isLoading ? '加载中...' : '测试 API V2' }}
        </button>
        <button @click="testApiV3" :disabled="apiStore.isLoading">
          {{ apiStore.isLoading ? '加载中...' : '测试 API V3' }}
        </button>
        <button @click="apiStore.reset" v-if="apiStore.hasData">重置</button>
      </div>
      
      <!-- API V1 结果 -->
      <div v-if="apiStore.apiV1Data" class="result">
        <h3>API V1 结果:</h3>
        <pre>{{ JSON.stringify(apiStore.apiV1Data, null, 2) }}</pre>
      </div>
      
      <!-- API V2 结果 -->
      <div v-if="apiStore.apiV2Data" class="result">
        <h3>API V2 结果:</h3>
        <pre>{{ JSON.stringify(apiStore.apiV2Data, null, 2) }}</pre>
      </div>
      
      <!-- API V3 结果 -->
      <div v-if="apiStore.apiV3Data" class="result">
        <h3>API V3 结果:</h3>
        <pre>{{ JSON.stringify(apiStore.apiV3Data, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useExampleStore } from '@/stores/example'
import { useApiStore } from '@/stores/api'

// 使用 Pinia stores
const exampleStore = useExampleStore()
const apiStore = useApiStore()

const testApiV1 = async () => {
  try {
    await apiStore.fetchApiV1()
  } catch (error) {
    console.error('API V1 请求失败:', error)
  }
}

const testApiV2 = async () => {
  try {
    await apiStore.fetchApiV2()
  } catch (error) {
    console.error('API V2 请求失败:', error)
  }
}

const testApiV3 = async () => {
  try {
    await apiStore.fetchApiV3()
  } catch (error) {
    console.error('API V3 请求失败:', error)
  }
}
</script>

<style scoped>
.home {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
}

h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

h3 {
  color: #42b983;
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.pinia-demo {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #e8f5e9;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

.store-info {
  margin-top: 1rem;
}

.store-info p {
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.api-test {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.error-message {
  padding: 1rem;
  background: #ffebee;
  border-left: 4px solid #f44336;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.error-message p {
  color: #c62828;
  margin-bottom: 0.5rem;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

button {
  padding: 0.75rem 1.5rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.3s;
}

button:hover:not(:disabled) {
  background: #35a372;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
  opacity: 0.6;
}

.result {
  margin-top: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 4px;
  overflow-x: auto;
  border-left: 4px solid #42b983;
}

pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-size: 0.9rem;
}
</style>
