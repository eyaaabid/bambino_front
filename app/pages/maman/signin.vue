<template>
  <div class="auth-page">
    <div class="auth-card">
      <!-- Header -->
      <div class="auth-header">
        <div class="heart-icon">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 28s-12-7.2-12-15C4 8.4 7.6 5 12 5c2.4 0 4 1.2 4 1.2S17.6 5 20 5c4.4 0 8 3.4 8 8 0 7.8-12 15-12 15z" fill="white"/>
          </svg>
        </div>
        <h1 class="auth-title">Bienvenue</h1>
        <p class="auth-subtitle">Espace Femme Enceinte</p>
      </div>

      <!-- Form -->
      <form class="auth-form" @submit.prevent="handleLogin">
        <div class="auth-field">
          <label class="auth-label">Email</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </span>
            <input
              v-model="email"
              type="email"
              placeholder="votre@email.com"
              class="auth-input"
            />
          </div>
        </div>

        <div class="auth-field">
          <label class="auth-label">Mot de passe</label>
          <div class="auth-input-wrapper">
            <span class="auth-input-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="auth-input"
            />
            <button type="button" class="auth-input-toggle" @click="showPassword = !showPassword">
              <svg v-if="!showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Remember + Forgot -->
        <div class="auth-options">
          <label class="auth-checkbox">
            <input v-model="rememberMe" type="checkbox" />
            <span class="auth-checkbox-mark"></span>
            <span class="auth-checkbox-text">Se souvenir de moi</span>
          </label>
          <NuxtLink to="#" class="auth-forgot">Mot de passe oublié ?</NuxtLink>
        </div>

        <p v-if="error" class="auth-error">{{ error }}</p>
        <!-- Submit -->
        <button type="submit" class="auth-submit" :disabled="loading">{{ loading ? 'Connexion...' : 'Se connecter' }}</button>
      </form>

      <!-- Footer links -->
      <div class="auth-footer">
        <p>Pas encore de compte ? <NuxtLink to="/maman/signup" class="auth-link">S'inscrire</NuxtLink></p>
        <NuxtLink to="/" class="auth-back">← Retour à l'accueil</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const error = ref('')
const loading = ref(false)

const auth = useAuth()
const router = useRouter()

async function handleLogin() {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Veuillez remplir email et mot de passe.'
    return
  }
  loading.value = true
  try {
    const { user } = await auth.login(email.value, password.value, rememberMe.value)
    await navigateTo(user?.role === 'staff' ? '/pro' : '/maman')
  } catch (e: unknown) {
    const err = e as { data?: { message?: string }; statusCode?: number }
    error.value = err?.data?.message || 'Email ou mot de passe incorrect.'
  } finally {
    loading.value = false
  }
}
</script>
