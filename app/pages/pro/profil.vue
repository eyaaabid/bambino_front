<template>
  <NuxtLayout name="pro-dashboard">
    <div class="dash-page-header">
      <NuxtLink to="/pro" class="dash-back-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </NuxtLink>
      <div class="dash-page-title-box">
        <h1>Mon établissement</h1>
        <p>Indiquez l’hôpital et le service dans lesquels vous exercez</p>
      </div>
    </div>

    <div class="dash-form-container">
      <p v-if="hospitalsLoadError" class="auth-error" style="margin-bottom: 1rem;">{{ hospitalsLoadError }}</p>
      <p v-if="error" class="auth-error" style="margin-bottom: 1rem;">{{ error }}</p>
      <p v-if="success" style="color: var(--success, #15803d); margin-bottom: 1rem;">{{ success }}</p>

      <div class="dash-form-section">
        <div class="dash-form-grid">
          <div class="dash-field">
            <label>Hôpital <span>*</span></label>
            <div class="dash-select-wrapper">
              <select v-model="hospitalId">
                <option value="">Sélectionner</option>
                <option v-for="h in hospitals" :key="h.id" :value="String(h.id)">{{ h.name }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div class="dash-field">
            <label>Service <span>*</span></label>
            <div class="dash-select-wrapper">
              <select v-model="serviceId" :disabled="!hospitalId">
                <option value="">Sélectionner</option>
                <option v-for="s in servicesForHospital" :key="s.id" :value="String(s.id)">{{ s.name }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div class="dash-form-footer" style="border: none; padding-top: 0;">
        <button class="dash-btn dash-btn--submit" type="button" :disabled="saving" @click="save">
          {{ saving ? 'Enregistrement…' : 'Enregistrer' }}
        </button>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { nextTick } from 'vue'

definePageMeta({ layout: false })

const api = useApi()
const auth = useAuth()
const { hospitals, hospitalsLoadError, fetchHospitals } = useHospitalOptions()
const hospitalId = ref('')
const serviceId = ref('')
const saving = ref(false)
const error = ref('')
const success = ref('')

const servicesForHospital = computed(() => {
  const h = hospitals.value.find((x) => String(x.id) === String(hospitalId.value))
  return h?.services ?? []
})

const syncingFromUser = ref(true)

watch(hospitalId, () => {
  if (syncingFromUser.value) return
  serviceId.value = ''
})

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/pro/signin')
    return
  }
  try {
    await auth.fetchUser()
    await fetchHospitals()
    syncingFromUser.value = true
    hospitalId.value =
      auth.user.value?.hospital_id != null && auth.user.value.hospital_id !== ''
        ? String(auth.user.value.hospital_id)
        : ''
    serviceId.value =
      auth.user.value?.service_id != null && auth.user.value.service_id !== ''
        ? String(auth.user.value.service_id)
        : ''
    // Le watch(hospitalId) vide le service hors synchro ; il s’exécute après ce bloc : attendre le flush Vue.
    await nextTick()
    syncingFromUser.value = false
  } catch {
    error.value = 'Impossible de charger votre profil.'
    syncingFromUser.value = false
  }
})

async function save() {
  error.value = ''
  success.value = ''
  if (!hospitalId.value || !serviceId.value) {
    error.value = 'Sélectionnez un hôpital et un service.'
    return
  }
  saving.value = true
  try {
    await auth.updateProfile({ hospital_id: hospitalId.value, service_id: serviceId.value })
    success.value = 'Modifications enregistrées.'
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; errors?: Record<string, string[]> } }
    if (err?.data?.errors) {
      error.value = Object.values(err.data.errors).flat()[0] || 'Erreur de validation.'
    } else {
      error.value = err?.data?.message || 'Erreur lors de l’enregistrement.'
    }
  } finally {
    saving.value = false
  }
}
</script>
