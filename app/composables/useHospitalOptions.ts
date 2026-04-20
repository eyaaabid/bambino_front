export type HospitalOption = {
  id: number | string
  name: string
  services: { id: number | string; name: string }[]
}

/**
 * Shared list for all pages (useState). Fails loudly so misconfigured NUXT_PUBLIC_API_BASE is visible.
 */
export function useHospitalOptions() {
  const api = useApi()
  const config = useRuntimeConfig()
  const hospitals = useState<HospitalOption[]>('hospitals-options', () => [])
  const hospitalsLoadError = useState<string | null>('hospitals-options-error', () => null)

  async function fetchHospitals(force = false) {
    if (!force && hospitals.value.length > 0) return
    hospitalsLoadError.value = null
    try {
      const data = await api.get<{ hospitals?: HospitalOption[] }>('hospitals')
      const list = Array.isArray(data?.hospitals) ? data.hospitals : []
      hospitals.value = list
      if (list.length === 0) {
        hospitalsLoadError.value =
          'Aucun hôpital dans la base MongoDB utilisée par l’API. Dans backend-node/.env, le segment après .net/ doit être le même que là où tu as lancé le seed : …/test?… si les données sont dans « test », ou …/bambino?… puis npm run seed. Redémarre l’API après chaque changement d’URI.'
      }
    } catch (e: unknown) {
      const base = (config.public.apiBase as string) || ''
      const msg =
        e && typeof e === 'object' && 'message' in e
          ? String((e as { message?: string }).message)
          : String(e)
      hospitalsLoadError.value =
        `Impossible de charger les hôpitaux (${msg}). Vérifiez que l’API Node tourne et que NUXT_PUBLIC_API_BASE pointe vers elle (ex. http://localhost:4000/api). Actuellement : ${base || '(non défini)'}`
      hospitals.value = []
      if (import.meta.dev) console.error('[fetchHospitals]', e)
    }
  }

  return { hospitals, hospitalsLoadError, fetchHospitals }
}
