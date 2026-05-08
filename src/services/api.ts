import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

// API 基础配置
const createApiInstance = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      // 可以在这里添加 token 等认证信息
      // const token = localStorage.getItem('token')
      // if (token) {
      //   config.headers.Authorization = `Bearer ${token}`
      // }
      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  // 响应拦截器
  instance.interceptors.response.use(
    (response) => {
      return response
    },
    (error) => {
      // 统一错误处理
      console.error('API Error:', error)
      return Promise.reject(error)
    }
  )

  return instance
}

// API V1 实例 - 代理到 /api/v1
export const apiV1 = createApiInstance('/api/v1')

// API V2 实例 - 代理到 /api/v2
export const apiV2 = createApiInstance('/api/v2')

// API V3 实例 - 代理到 /api/v3
export const apiV3 = createApiInstance('/api/v3')

// 导出类型
export type { AxiosInstance, AxiosRequestConfig }
