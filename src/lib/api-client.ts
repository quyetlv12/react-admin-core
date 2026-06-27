import axios, { AxiosError, type AxiosRequestConfig } from 'axios'
import { appConfig } from '@/config/app.config'
import { clearSession, getAccessToken } from './auth'

export type ApiError = {
  message: string
  status?: number
  details?: unknown
}

const client = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: 12_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

client.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      clearSession()
    }

    const apiError: ApiError = {
      message:
        (error.response?.data as { message?: string } | undefined)?.message ??
        error.message ??
        'Unexpected API error',
      status: error.response?.status,
      details: error.response?.data,
    }

    return Promise.reject(apiError)
  },
)

export const apiClient = {
  get<T>(url: string, config?: AxiosRequestConfig) {
    return client.get<T>(url, config).then((response) => response.data)
  },
  post<T, TPayload = unknown>(url: string, payload?: TPayload, config?: AxiosRequestConfig) {
    return client.post<T>(url, payload, config).then((response) => response.data)
  },
  put<T, TPayload = unknown>(url: string, payload?: TPayload, config?: AxiosRequestConfig) {
    return client.put<T>(url, payload, config).then((response) => response.data)
  },
  patch<T, TPayload = unknown>(url: string, payload?: TPayload, config?: AxiosRequestConfig) {
    return client.patch<T>(url, payload, config).then((response) => response.data)
  },
  delete<T>(url: string, config?: AxiosRequestConfig) {
    return client.delete<T>(url, config).then((response) => response.data)
  },
}
