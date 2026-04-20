export type User = {
  id: number | string
  name: string
  first_name?: string
  last_name?: string
  email: string
  phone?: string
  role: 'patient' | 'staff'
  hospital_id?: number | string | null
  service_id?: number | string | null
  hospital?: { id: number | string; name: string } | null
  service?: { id: number | string; name: string } | null
  patient?: {
    id: number | string
    dossier_number: string
    semaines_amenorrhee?: number
    trimestre?: number
    dpa?: string
    jours_avant_accouchement?: number
    status?: string
    hospital_id?: number | string | null
    service_id?: number | string | null
    hospital?: { id: number | string; name: string } | null
    service?: { id: number | string; name: string } | null
  }
}

export function useAuth() {
  const user = useState<User | null>('auth-user', () => null)
  const api = useApi()

  const isLoggedIn = computed(() => !!user.value)
  const isPatient = computed(() => user.value?.role === 'patient')
  const isStaff = computed(() => user.value?.role === 'staff')

  function setToken(token: string) {
    if (import.meta.client) {
      localStorage.setItem('babysoon_token', token)
    }
  }

  function clearToken() {
    if (import.meta.client) {
      localStorage.removeItem('babysoon_token')
    }
    user.value = null
  }

  async function fetchUser() {
    const token = api.getToken()
    if (!token) {
      user.value = null
      return null
    }
    try {
      const data = await api.get<{ user: User }>('auth/user')
      user.value = data.user
      return data.user
    } catch {
      clearToken()
      return null
    }
  }

  async function login(email: string, password: string, remember?: boolean) {
    const data = await api.post<{ user: User; token: string }>('auth/login', { email, password })
    setToken(data.token)
    user.value = data.user
    return data
  }

  async function register(payload: {
    first_name: string
    last_name: string
    email: string
    phone?: string
    date_accouchement?: string
    hospital_id: number | string
    service_id: number | string
    password: string
    password_confirmation: string
  }) {
    const data = await api.post<{ user: User; token: string }>('auth/register', {
      ...payload,
      password_confirmation: payload.password_confirmation || payload.password,
    })
    setToken(data.token)
    user.value = data.user
    return data
  }

  async function registerStaff(payload: {
    first_name: string
    last_name: string
    email: string
    phone?: string | null
    hospital_id: number | string
    service_id: number | string
    password: string
    password_confirmation: string
  }) {
    const data = await api.post<{ user: User; token: string }>('auth/register-staff', {
      ...payload,
      password_confirmation: payload.password_confirmation || payload.password,
    })
    setToken(data.token)
    user.value = data.user
    return data
  }

  async function updateProfile(payload: { hospital_id: number | string; service_id: number | string }) {
    const data = await api.put<{ user: User }>('auth/profile', payload)
    user.value = data.user
    return data
  }

  async function logout() {
    try {
      await api.post('auth/logout')
    } catch {
      // ignore
    }
    clearToken()
  }

  async function initAuth() {
    if (import.meta.server) return
    const token = api.getToken()
    if (token && !user.value) {
      await fetchUser()
    }
  }

  return {
    user,
    isLoggedIn,
    isPatient,
    isStaff,
    login,
    register,
    registerStaff,
    updateProfile,
    logout,
    fetchUser,
    initAuth,
    setToken,
    clearToken,
  }
}
