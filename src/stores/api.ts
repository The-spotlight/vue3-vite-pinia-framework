import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiV1, apiV2, apiV3 } from '@/services/api'
import type { AxiosResponse } from 'axios'

interface ApiResponse {
  status: string
  message: string
  data: any
}

export const useApiStore = defineStore('api', () => {
  // 状态
  const loading = ref(false)
  const error = ref<string | null>(null)
  const apiV1Data = ref<ApiResponse | null>(null)
  const apiV2Data = ref<ApiResponse | null>(null)
  const apiV3Data = ref<ApiResponse | null>(null)

  // 计算属性
  const hasData = computed(() => {
    return !!(apiV1Data.value || apiV2Data.value || apiV3Data.value)
  })

  const isLoading = computed(() => loading.value)

  // Actions
  async function fetchApiV1() {
    loading.value = true
    error.value = null
    try {
      const response: AxiosResponse<ApiResponse> = await apiV1.get('/test.json')
      apiV1Data.value = response.data
      return response.data
    } catch (err: any) {
      error.value = err.message || 'API V1 请求失败'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchApiV2() {
    loading.value = true
    error.value = null
    try {
      const response: AxiosResponse<ApiResponse> = await apiV2.get('/test.json')
      apiV2Data.value = response.data
      return response.data
    } catch (err: any) {
      error.value = err.message || 'API V2 请求失败'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchApiV3() {
    loading.value = true
    error.value = null
    try {
      const response: AxiosResponse<ApiResponse> = await apiV3.get('/test.json')
      apiV3Data.value = response.data
      return response.data
    } catch (err: any) {
      error.value = err.message || 'API V3 请求失败'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function reset() {
    apiV1Data.value = null
    apiV2Data.value = null
    apiV3Data.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    loading,
    error,
    apiV1Data,
    apiV2Data,
    apiV3Data,
    // Computed
    hasData,
    isLoading,
    // Actions
    fetchApiV1,
    fetchApiV2,
    fetchApiV3,
    clearError,
    reset,
  }
})
