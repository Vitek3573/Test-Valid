export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type HttpRequestConfig<TBody> = {
    url: string
    method?: HttpMethod
    headers?: Record<string, string>
    body?: TBody
}
