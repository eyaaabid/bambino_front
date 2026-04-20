<template>
  <div class="auth-page">
    <div class="auth-signup-wrapper">
      <div class="auth-header">
        <div class="auth-icon-pro" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <h1 class="auth-title auth-title--pro">Créer un compte pro</h1>
        <p class="auth-subtitle">Personnel de santé — rejoignez votre établissement sur Bambino</p>
      </div>

      <div class="auth-card auth-card--wide">
        <form class="auth-form" @submit.prevent="handleSignup">
          <div class="auth-row">
            <div class="auth-field">
              <label class="auth-label">Prénom</label>
              <div class="auth-input-wrapper">
                <span class="auth-input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input v-model="prenom" type="text" placeholder="Votre prénom" class="auth-input" />
              </div>
            </div>
            <div class="auth-field">
              <label class="auth-label">Nom</label>
              <div class="auth-input-wrapper">
                <span class="auth-input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input v-model="nom" type="text" placeholder="Votre nom" class="auth-input" />
              </div>
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label">Email professionnel</label>
            <div class="auth-input-wrapper">
              <span class="auth-input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <input v-model="email" type="email" placeholder="vous@etablissement.tn" class="auth-input" />
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label">Téléphone <span style="font-weight: 500; color: var(--muted)">(optionnel)</span></label>
            <div class="auth-phone-field">
              <div class="auth-phone-prefix" title="Tunisie">
                <span class="auth-flag-tn">
                  <img src="/flag-tunisia.svg" alt="" width="28" height="19" class="auth-flag-tn-img" loading="lazy" role="presentation" />
                </span>
                <span class="auth-cc">+216</span>
              </div>
              <input
                v-model="phoneFormatted"
                type="tel"
                inputmode="numeric"
                autocomplete="tel-national"
                placeholder="12 345 678"
                class="auth-input auth-input--phone-local"
              />
            </div>
            <p class="auth-hint">Si renseigné : mobile tunisien, 8 chiffres après +216.</p>
          </div>

          <p v-if="hospitalsLoadError" class="auth-error" style="margin-bottom: 0.75rem">{{ hospitalsLoadError }}</p>

          <div class="auth-row">
            <div class="auth-field">
              <label class="auth-label">Hôpital / clinique</label>
              <select v-model="hospitalId" class="auth-input" style="width: 100%">
                <option value="">Sélectionner un établissement</option>
                <option v-for="h in hospitals" :key="h.id" :value="String(h.id)">{{ h.name }}</option>
              </select>
            </div>
            <div class="auth-field">
              <label class="auth-label">Service</label>
              <select v-model="serviceId" class="auth-input" style="width: 100%" :disabled="!hospitalId">
                <option value="">Sélectionner un service</option>
                <option v-for="s in servicesForHospital" :key="s.id" :value="String(s.id)">{{ s.name }}</option>
              </select>
            </div>
          </div>

          <div class="auth-row">
            <div class="auth-field">
              <label class="auth-label">Mot de passe</label>
              <div class="auth-input-wrapper">
                <span class="auth-input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••" class="auth-input" />
                <button type="button" class="auth-input-toggle" @click="showPassword = !showPassword">
                  <svg v-if="!showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="auth-field">
              <label class="auth-label">Confirmer le mot de passe</label>
              <div class="auth-input-wrapper">
                <span class="auth-input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input v-model="confirmPassword" type="password" placeholder="••••••••" class="auth-input" />
              </div>
            </div>
          </div>

          <div class="auth-options">
            <label class="auth-checkbox">
              <input v-model="acceptTerms" type="checkbox" />
              <span class="auth-checkbox-mark"></span>
              <span class="auth-checkbox-text">
                J'accepte les
                <NuxtLink to="#" class="auth-link auth-link--inline">conditions d'utilisation</NuxtLink>
                et la
                <NuxtLink to="#" class="auth-link auth-link--inline">politique de confidentialité</NuxtLink>
              </span>
            </label>
          </div>

          <p v-if="error" class="auth-error">{{ error }}</p>
          <button type="submit" class="auth-submit" :disabled="loading">{{ loading ? 'Création...' : 'Créer mon compte pro' }}</button>
        </form>

        <div class="auth-footer">
          <p>Vous avez déjà un compte ? <NuxtLink to="/pro/signin" class="auth-link">Se connecter</NuxtLink></p>
          <NuxtLink to="/" class="auth-back">← Retour à l'accueil</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const TN_MOBILE = /^[2-9]\d{7}$/

const prenom = ref('')
const nom = ref('')
const email = ref('')
const phoneDigits = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const acceptTerms = ref(false)
const error = ref('')
const loading = ref(false)

const auth = useAuth()
const { hospitals, hospitalsLoadError, fetchHospitals } = useHospitalOptions()
const hospitalId = ref('')
const serviceId = ref('')

const servicesForHospital = computed(() => {
  const h = hospitals.value.find((x) => String(x.id) === String(hospitalId.value))
  return h?.services ?? []
})

watch(hospitalId, () => {
  serviceId.value = ''
})

const phoneFormatted = computed({
  get() {
    const d = phoneDigits.value
    if (!d) return ''
    if (d.length <= 2) return d
    if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`
    return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 8)}`
  },
  set(v: string) {
    phoneDigits.value = v.replace(/\D/g, '').slice(0, 8)
  },
})

function tunisiaPhoneE164(): string {
  return `+216${phoneDigits.value}`
}

onMounted(() => {
  void fetchHospitals()
})

async function handleSignup() {
  error.value = ''
  if (!prenom.value || !nom.value || !email.value || !password.value) {
    error.value = 'Veuillez remplir tous les champs obligatoires.'
    return
  }
  if (phoneDigits.value && !TN_MOBILE.test(phoneDigits.value)) {
    error.value = 'Numéro mobile invalide : 8 chiffres tunisiens attendus.'
    return
  }
  if (password.value !== confirmPassword.value) {
    error.value = 'Les mots de passe ne correspondent pas.'
    return
  }
  if (!acceptTerms.value) {
    error.value = "Veuillez accepter les conditions d'utilisation."
    return
  }
  if (!hospitalId.value || !serviceId.value) {
    error.value = 'Veuillez sélectionner un établissement et un service.'
    return
  }
  loading.value = true
  try {
    await auth.registerStaff({
      first_name: prenom.value,
      last_name: nom.value,
      email: email.value,
      ...(phoneDigits.value && TN_MOBILE.test(phoneDigits.value) ? { phone: tunisiaPhoneE164() } : {}),
      hospital_id: hospitalId.value,
      service_id: serviceId.value,
      password: password.value,
      password_confirmation: confirmPassword.value,
    })
    await navigateTo('/pro')
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; errors?: Record<string, string[]> } }
    if (err?.data?.errors) {
      const first = Object.values(err.data.errors).flat()[0]
      error.value = first || "Erreur lors de l'inscription."
    } else {
      error.value = err?.data?.message || "Erreur lors de l'inscription."
    }
  } finally {
    loading.value = false
  }
}
</script>
