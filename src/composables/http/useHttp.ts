import { ref } from 'vue'
import type { HttpRequestConfig } from './types'

export function useHttp<TResponse, TBody = unknown>() {
    const data = ref<TResponse | null>(null)
    const error = ref<string | null>(null)
    const status = ref<number | null>(null)

    const loading = ref(false)
    const success = ref(false)

    const execute = async (config: HttpRequestConfig<TBody>) => {
        loading.value = true
        success.value = false
        error.value = null

        try {
            const response = await fetch(config.url, {
                method: config.method ?? 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(config.headers ?? {})
                },
                body: config.body ? JSON.stringify(config.body) : undefined
            })

            status.value = response.status

            if (!response.ok) {
                throw new Error(`HTTP error ${response.status}`)
            }

            data.value = await response.json()
            success.value = true
        } catch (err: any) {
            error.value = err.message ?? 'Unknown error'
        } finally {
            loading.value = false
        }
    }

    return {
        data,
        error,
        status,
        loading,
        success,
        execute
    }
}
