export function useApi() {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase as string

  function getToken(): string | null {
    if (import.meta.server) return null
    return localStorage.getItem('babysoon_token')
  }

  function getHeaders(method: string): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
    }
    if (method !== 'GET' && method !== 'HEAD') {
      headers['Content-Type'] = 'application/json'
    }
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
    return headers
  }

  async function request<T>(
    path: string,
    options: { method?: string; body?: unknown; query?: Record<string, string> } = {}
  ): Promise<T> {
    const { method = 'GET', body, query } = options
    const url = path.startsWith('http') ? path : `${apiBase.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
    const res = await $fetch<T>(url, {
      method,
      headers: getHeaders(method),
      body:
        body !== undefined && method !== 'GET' && method !== 'HEAD'
          ? typeof body === 'string'
            ? body
            : body
          : undefined,
      query,
    })
    return res
  }

  return {
    apiBase,
    getToken,
    getHeaders,
    get: <T>(path: string, query?: Record<string, string>) => request<T>(path, { method: 'GET', query }),
    post: <T>(path: string, body?: unknown) => request<T>(path, { method: 'POST', body }),
    put: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PUT', body }),
    delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
    request,
  }
}
